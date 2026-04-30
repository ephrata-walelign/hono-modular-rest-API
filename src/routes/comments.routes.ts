import { Hono } from 'hono';
import {
  createComment,
  getComments,
  getCommentsByPost,
} from '../services/comments.service';

const commentRoute = new Hono();

// GET all comments
commentRoute.get('/', async (c) => {
  return c.json(await getComments());
});

// GET comments by post
commentRoute.get('/post/:postId', async (c) => {
  const postId = c.req.param('postId');
  return c.json(await getCommentsByPost(postId));
});

// CREATE comment
commentRoute.post('/', async (c) => {
  const body = await c.req.json();
  return c.json(await createComment(body));
});

export default commentRoute;
