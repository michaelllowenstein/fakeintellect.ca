/**
 * Publish the three FakeIntellect AI essays via the existing posts schema.
 * Usage: npm run publish:essays --workspace=server [-- --dry-run]
 * Run from the repository root. No schema changes are required.
 */
import * as path from 'node:path';
import { readFileSync } from 'node:fs';
import * as dotenv from 'dotenv';
import { closePool, withTransaction } from './pool';

// Respect a DATABASE_URL supplied by the shell or deployment environment.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const contentDir = path.resolve(__dirname, '../../../content/essays');
const authorUsername = process.env.ESSAY_AUTHOR_USERNAME || 'ghost';

const essays = [
  {
    file: 'learn-the-fundamentals-before-ai-code.md',
    slug: 'before-you-ask-ai-to-write-another-line-of-code',
    subtitle: 'The faster the tools become, the more important the fundamentals become.',
    excerpt: 'AI can generate software quickly. Understanding correctness, failures, data, and systems remains our responsibility.',
    tags: ['engineering', 'technology', 'opinion'],
    featured: true,
  },
  {
    file: 'what-we-can-finally-build.md',
    slug: 'the-most-exciting-thing-about-ai-is-what-we-can-build',
    subtitle: 'The opportunity is not in generating more code. It is in building better systems.',
    excerpt: 'Shared infrastructure, knowledge retrieval, and carefully scoped automation create leverage that raw code generation cannot.',
    tags: ['engineering', 'technology'],
    featured: true,
  },
  {
    file: 'difficult-conversations-about-ai.md',
    slug: 'we-need-to-have-the-difficult-conversations-about-ai',
    subtitle: 'Progress requires harder questions, not louder certainty.',
    excerpt: 'The ethics of AI, accountability, labour, and uncertainty deserve more than a binary argument about innovation.',
    tags: ['ai-ethics', 'philosophy', 'technology', 'opinion'],
    featured: true,
  },
] as const;

const tagMetadata: Record<string, { name: string; color: string; description: string }> = {
  engineering: { name: 'Engineering', color: '#3b82f6', description: 'The practice of building things that work' },
  technology: { name: 'Technology', color: '#06b6d4', description: 'The machines are learning' },
  opinion: { name: 'Opinion', color: '#ef4444', description: 'Wrong, but confidently' },
  philosophy: { name: 'Philosophy', color: '#8b5cf6', description: 'Thinking about thinking' },
  'ai-ethics': { name: 'AI Ethics', color: '#ef4444', description: 'The questions we are not asking loudly enough' },
};

type Article = typeof essays[number] & { title: string; content: string; readingTime: number };

function loadArticles(): Article[] {
  return essays.map((essay) => {
    const raw = readFileSync(path.join(contentDir, essay.file), 'utf8').trim();
    const firstLine = raw.split(/\r?\n/, 1)[0];
    if (!firstLine.startsWith('# ')) {
      throw new Error(`Expected Markdown H1 in ${essay.file}`);
    }
    const title = firstLine.slice(2).trim();
    const content = raw.replace(/^# .+\r?\n/, '').trim();
    if (!content || !title) throw new Error(`Empty article: ${essay.file}`);
    const words = content.match(/\S+/g)?.length ?? 0;
    return { ...essay, title, content, readingTime: Math.max(1, Math.ceil(words / 220)) };
  });
}

async function main() {
  const articles = loadArticles();
  if (process.argv.includes('--dry-run')) {
    for (const { slug, title, readingTime, tags } of articles) {
      console.log(`[dry-run] ${slug} | ${title} | ${readingTime} min | ${tags.join(', ')}`);
    }
    return;
  }

  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');

  await withTransaction(async (db) => {
    const author = await db.query<{ id: string }>(
      'SELECT id FROM authors WHERE username = $1 LIMIT 1', [authorUsername]
    );
    if (!author.rows[0]) {
      throw new Error(`Author '${authorUsername}' not found. Run the base seed or set ESSAY_AUTHOR_USERNAME.`);
    }

    const allTags = [...new Set(articles.flatMap((article) => article.tags))];
    const tagIds = new Map<string, string>();
    for (const slug of allTags) {
      const tag = tagMetadata[slug];
      const result = await db.query<{ id: string }>(
        `INSERT INTO tags (name, slug, color, description)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
        [tag.name, slug, tag.color, tag.description]
      );
      tagIds.set(slug, result.rows[0].id);
    }

    // Order establishes an editorial series; do not reset dates on re-import.
    for (let i = 0; i < articles.length; i++) {
      const article = articles[i];
      const post = await db.query<{ id: string }>(
        `INSERT INTO posts
          (slug, title, subtitle, excerpt, content, reading_time_minutes,
           status, is_featured, is_pinned, author_id, published_at)
         VALUES ($1, $2, $3, $4, $5, $6, 'published', $7, FALSE, $8,
                 NOW() - ($9::integer * INTERVAL '1 day'))
         ON CONFLICT (slug) DO UPDATE SET
           title = EXCLUDED.title,
           subtitle = EXCLUDED.subtitle,
           excerpt = EXCLUDED.excerpt,
           content = EXCLUDED.content,
           reading_time_minutes = EXCLUDED.reading_time_minutes,
           status = 'published',
           is_featured = EXCLUDED.is_featured,
           published_at = COALESCE(posts.published_at, EXCLUDED.published_at)
         RETURNING id`,
        [article.slug, article.title, article.subtitle, article.excerpt,
         article.content, article.readingTime, article.featured, author.rows[0].id, 2 - i]
      );
      // Reconcile the tag set on updates, avoiding stale associations.
      await db.query('DELETE FROM post_tags WHERE post_id = $1', [post.rows[0].id]);
      for (const tagSlug of article.tags) {
        await db.query(
          'INSERT INTO post_tags (post_id, tag_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
          [post.rows[0].id, tagIds.get(tagSlug)]
        );
      }
      console.log(`Published: /posts/${article.slug}`);
    }
  });
}

main().catch((error) => {
  console.error('Essay publication failed:', error);
  process.exitCode = 1;
}).finally(async () => {
  await closePool();
});
