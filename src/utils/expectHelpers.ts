import { expect } from '@playwright/test';

export function expectStatus(response: { status: () => number }, statusCode: number) {
  expect(response.status(), 'Status code mismatch').toBe(statusCode);
}

export function expectPostStructure(post: unknown) {
  if (Array.isArray(post)) {
    post.forEach((p, i) => expectPostStructure(p));
    return;
  }
  expect(post, 'Post object is undefined').toBeDefined();
  expect(post, 'Missing userId').toHaveProperty('userId');
  expect(post, 'Missing id').toHaveProperty('id');
  expect(post, 'Missing title').toHaveProperty('title');
  expect(post, 'Missing body').toHaveProperty('body');
}

export function expectCommentStructure(comment: unknown) {
  if (Array.isArray(comment)) {
    comment.forEach((c, i) => expectCommentStructure(c));
    return;
  }
  expect(comment, 'Comment object is undefined').toBeDefined();
  expect(comment, 'Missing postId').toHaveProperty('postId');
  expect(comment, 'Missing id').toHaveProperty('id');
  expect(comment, 'Missing name').toHaveProperty('name');
  expect(comment, 'Missing email').toHaveProperty('email');
  expect(comment, 'Missing body').toHaveProperty('body');
}
