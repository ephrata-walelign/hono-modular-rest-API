import { Hono } from 'hono';
import { serve } from '@hono/node-server';

import userRoute from './routes/users.routes';
import postRoute from './routes/posts.routes';
import commentRoute from './routes/comments.routes';

const app = new Hono();
app.get('/', (c) => c.text('API is running '));

app.route('/users', userRoute);
app.route('/posts', postRoute);
app.route('/comments', commentRoute);

serve({
  fetch: app.fetch,
  port: 3000,
});

console.log('Server running on http://localhost:3000');