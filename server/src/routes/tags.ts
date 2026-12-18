import type { FastifyInstance } from 'fastify';
import * as tagsRepo from '../repositories/tags';

export async function tagsRoutes(app: FastifyInstance) {
  app.get('/tags', async (_req, reply) => {
    const tags = await tagsRepo.getAllTags();
    return reply.send({ data: tags });
  });

  app.get<{ Params: { slug: string } }>('/tags/:slug', async (req, reply) => {
    const tag = await tagsRepo.getTagBySlug(req.params.slug);
    if (!tag) return reply.status(404).send({ statusCode: 404, error: 'Not Found', message: 'Tag not found' });
    return reply.send({ data: tag });
  });
}
