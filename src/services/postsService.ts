import { ApiClient } from '../clients/apiClient';
import { validPostData, updatedPostData } from '../data/postsData';

// Puedes importar los tipos de postsData si quieres tipado fuerte en los métodos

type PostPayload = typeof validPostData;
type PostUpdatePayload = typeof updatedPostData;

export class PostsService {
  constructor(private readonly apiClient: ApiClient) {}

  /** Get all posts */
  async getAllPosts(headers?: Record<string, string>) {
    return this.apiClient.get('/posts', headers);
  }

  /** Get a post by its ID */
  async getPostById(id: number, headers?: Record<string, string>) {
    return this.apiClient.get(`/posts/${id}`, headers);
  }

  /** Get comments for a post */
  async getPostComments(id: number, headers?: Record<string, string>) {
    return this.apiClient.get(`/posts/${id}/comments`, headers);
  }

  /** Create a new post */
  async createPost(data: PostPayload, headers?: Record<string, string>) {
    return this.apiClient.post('/posts', data, headers);
  }

  /** Update a post (PUT) */
  async updatePost(id: number, data: PostPayload, headers?: Record<string, string>) {
    return this.apiClient.put(`/posts/${id}`, data, headers);
  }

  /** Partially update a post (PATCH) */
  async patchPost(id: number, data: Partial<PostPayload>, headers?: Record<string, string>) {
    return this.apiClient.patch(`/posts/${id}`, data, headers);
  }

  /** Delete a post */
  async deletePost(id: number, headers?: Record<string, string>) {
    return this.apiClient.delete(`/posts/${id}`, headers);
  }
}
