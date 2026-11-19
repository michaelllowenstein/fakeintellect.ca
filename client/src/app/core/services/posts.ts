import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import type {
  Post, PostSummary, PaginatedResponse, PostListParams
} from '@fakeintellect/types';
import { LOCAL_ESSAYS, localEssayBySlug, toPostSummary } from '../../content/local-essays';

/**
 * Local-first for the bundled essays, with backwards-compatible API support
 * for existing posts. If the API is offline, the three essays still work.
 */
@Injectable({ providedIn: 'root' })
export class PostsService {
  private readonly http = inject(HttpClient);

  private readonly localSummaries = LOCAL_ESSAYS.map(toPostSummary);

  private remotePosts(): Observable<PostSummary[]> {
    // Read the catalogue once so combined pagination/search stays consistent.
    // The current API supports arbitrary pageSize; adjust if you add an API cap.
    return this.http.get<PaginatedResponse<PostSummary>>('/api/v1/posts', {
      params: new HttpParams().set('page', 1).set('pageSize', 10000),
    }).pipe(
      map((response) => response.data),
      catchError(() => of([] as PostSummary[])),
    );
  }

  listPosts(params: PostListParams = {}): Observable<PaginatedResponse<PostSummary>> {
    return this.remotePosts().pipe(map((remote) => {
      const localSlugs = new Set(this.localSummaries.map((post) => post.slug));
      const combined = [
        ...this.localSummaries,
        ...remote.filter((post) => !localSlugs.has(post.slug)),
      ];
      const search = params.search?.trim().toLocaleLowerCase();
      const filtered = combined.filter((post) =>
        (!params.status || post.status === params.status) &&
        (!params.featured || post.isFeatured) &&
        (!params.tag || post.tags.some((tag) => tag.slug === params.tag)) &&
        (!search || [post.title, post.subtitle ?? '', post.excerpt]
          .some((value) => value.toLocaleLowerCase().includes(search)))
      ).sort((a, b) =>
        Number(b.isPinned) - Number(a.isPinned) ||
        (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '')
      );
      const page = Math.max(1, params.page ?? 1);
      const pageSize = Math.max(1, params.pageSize ?? 10);
      const total = filtered.length;
      return {
        data: filtered.slice((page - 1) * pageSize, page * pageSize),
        pagination: {
          page, pageSize, total,
          totalPages: Math.ceil(total / pageSize),
          hasNext: page * pageSize < total,
          hasPrev: page > 1,
        },
      };
    }));
  }

  getFeaturedPosts(): Observable<{ data: PostSummary[] }> {
    return this.listPosts({ pageSize: 3, featured: true }).pipe(
      map(({ data }) => ({ data }))
    );
  }

  getPost(slug: string): Observable<{ data: Post }> {
    const local = localEssayBySlug(slug);
    if (local) return of({ data: local });
    return this.http.get<{ data: Post }>(`/api/v1/posts/${encodeURIComponent(slug)}`);
  }

  getRelatedPosts(slug: string): Observable<{ data: PostSummary[] }> {
    const local = localEssayBySlug(slug);
    if (!local) {
      return this.http.get<{ data: PostSummary[] }>(
        `/api/v1/posts/${encodeURIComponent(slug)}/related`
      ).pipe(catchError(() => of({ data: [] })));
    }
    const tags = new Set(local.tags.map((tag) => tag.slug));
    return this.listPosts({ pageSize: 10000 }).pipe(map(({ data }) => ({
      data: data.filter((post) => post.slug !== slug &&
        post.tags.some((tag) => tags.has(tag.slug))).slice(0, 3),
    })));
  }

  likePost(id: string): Observable<void> {
    // Static essays have no server-side reaction state.
    if (id.startsWith('local-')) return of(void 0);
    return this.http.post<void>(`/api/v1/posts/${id}/like`, {});
  }
}
