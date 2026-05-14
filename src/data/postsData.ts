type PostPayload = {
  title: string;
  body: string;
  userId: number;
};

type PostUpdatePayload = PostPayload & {
  id: number;
};

type InvalidPostPayload = {
  title: string;
  body: string;
  userId: null;
};

export const validPostData: Readonly<PostPayload> = {
  title: 'API testing homework',
  body: 'This post was created as part of the API testing homework.',
  userId: 1,
};

export const updatedPostData: Readonly<PostUpdatePayload> = {
  id: 1,
  title: 'Updated API testing homework',
  body: 'This post was updated using a PUT request.',
  userId: 1,
};

export const invalidPostData: Readonly<InvalidPostPayload> = {
  title: '',
  body: '',
  userId: null,
};
