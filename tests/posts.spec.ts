import { test, expect } from '@playwright/test';
import { ApiClient } from '../src/clients/apiClient';
import { PostsService } from '../src/services/postsService';
import { validPostData, updatedPostData } from '../src/data/postsData';
import { expectStatus, expectPostStructure, expectCommentStructure } from '../src/utils/expectHelpers';

test.describe('JSONPlaceholder Posts API Tests', () => {
  let postsService: PostsService;

  test.beforeEach(({ request }) => {
    const apiClient = new ApiClient(request);
    postsService = new PostsService(apiClient);
  });

  test.describe('GET - List and Fetch Posts', () => {
    test('should return all posts with status 200 and valid array', async () => {
      const response = await postsService.getAllPosts();

      expectStatus(response, 200);

      const body = await response.json();
      expect(Array.isArray(body), 'Response should be an array').toBeTruthy();
      expect(body.length, 'Posts array should not be empty').toBeGreaterThan(0);
      expectPostStructure(body[0]);
    });

    test('should return a post by id with correct structure and matching id', async () => {
      const response = await postsService.getPostById(1);

      expectStatus(response, 200);

      const body = await response.json();
      expectPostStructure(body);
      expect(body.id, 'Post id should match requested id').toBe(1);
    });

    test('should return comments for a post with valid structure', async () => {
      const response = await postsService.getPostComments(1);

      expectStatus(response, 200);

      const body = await response.json();
      expect(Array.isArray(body), 'Comments should be an array').toBeTruthy();
      expect(body.length, 'Comments array should have content').toBeGreaterThan(0);
      expectCommentStructure(body[0]);
    });

    test('should return 404 for non-existent post', async () => {
      const response = await postsService.getPostById(999999);

      expectStatus(response, 404);
    });
  });

  test.describe('POST - Create Posts', () => {
    test('should create a new post with status 201 and return complete object', async () => {
      const response = await postsService.createPost(validPostData);

      expectStatus(response, 201);

      const body = await response.json();
      expect(body.title, 'Created post title should match').toBe(validPostData.title);
      expect(body.body, 'Created post body should match').toBe(validPostData.body);
      expect(body.userId, 'Created post userId should match').toBe(validPostData.userId);
      expect(body, 'Created post should have id').toHaveProperty('id');
    });

    test('should preserve the sent title in created post', async () => {
      const response = await postsService.createPost(validPostData);

      expectStatus(response, 201);

      const body = await response.json();
      expect(body.title, 'Post title should contain "API testing"').toContain('API testing');
    });

    test('should preserve userId in created post', async () => {
      const response = await postsService.createPost(validPostData);

      expectStatus(response, 201);

      const body = await response.json();
      expect(body.userId, 'Created post userId should be 1').toBe(1);
    });
  });

  test.describe('PUT - Update Posts', () => {
    test('should update an existing post with status 200 and correct data', async () => {
      const response = await postsService.updatePost(1, validPostData);

      expectStatus(response, 200);

      const body = await response.json();
      expect(body.id, 'Updated post id should remain unchanged').toBe(1);
      expect(body.title, 'Updated post title should match').toBe(validPostData.title);
      expect(body.body, 'Updated post body should match').toBe(validPostData.body);
      expect(body.userId, 'Updated post userId should match').toBe(validPostData.userId);
    });

    test('should reflect updated title and body in the post', async () => {
      const response = await postsService.updatePost(1, updatedPostData);

      expectStatus(response, 200);

      const body = await response.json();
      expect(body.title, 'Updated post should contain "Updated"').toContain('Updated');
      expect(body.body, 'Updated post should contain "PUT request"').toContain('PUT request');
    });
  });

  test.describe('DELETE - Remove Posts', () => {
    test('should delete a post and return status 200', async () => {
      const response = await postsService.deletePost(1);

      expectStatus(response, 200);
      expect(response.ok(), 'Delete response should be OK').toBeTruthy();
    });
  });
});
