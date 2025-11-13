// Entry point for Express.js server
// Uses ES module syntax 
// Modular routing: auth, todos, profile
// Assumes all controllers and middleware are properly implemented

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';

// Import modular routes
import authRoutes from './routes/auth.js';
import todoRoutes from './routes/todo.js';
import profileRoutes from './routes/profile.js';

const port = process.env.PORT || 4000;
const app = express();
app.use(bodyParser.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/profile', profileRoutes);

// Export the Express app so serverless platforms (like Vercel) can use it.
// When running locally (not on Vercel), start the server as usual.
export default app;

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}
