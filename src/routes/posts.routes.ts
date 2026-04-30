import { Hono } from 'hono';
import {
  createPost,
  getPosts,
  getPostsByUser,
} from '../services/posts.service';

const postRoute = new Hono();

// GET all posts
postRoute.get('/', async (c) => {
  return c.json(await getPosts());
});

// GET posts by user
postRoute.get('/user/:userId', async (c) => {
  const userId = c.req.param('userId');
  return c.json(await getPostsByUser(userId));
});

// CREATE post
postRoute.post('/', async (c) => {
  const body = await c.req.json();
  return c.json(await createPost(body));
});

export default postRoute;