import { Hono } from 'hono';
import { createUser, getUsers } from '../services/users.service';

const userRoute = new Hono();

// GET users
userRoute.get('/', async (c) => {
  return c.json(await getUsers());
});

// POST user
userRoute.post('/', async (c) => {
  const body = await c.req.json();
  const user = await createUser(body);
  return c.json(user);
});

export default userRoute;