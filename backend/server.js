import express from 'express';
import cors from 'cors';
import { requestLogger } from './middleware/logger.js';
import authRouter from './routes/auth.js';
import postsRouter from './routes/posts.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON body parsing
app.use(cors());
app.use(express.json());

// Custom logging middleware
app.use(requestLogger);

// Mount routers under /api namespace
app.use('/api', authRouter);
app.use('/api', postsRouter);

// Start server
app.listen(PORT, () => {
  console.log(`[SERVER] Blog API running on port ${PORT}`);
  console.log(`[SERVER] Loaded separated architecture:`);
  console.log(`  - Middleware: backend/middleware/logger.js`);
  console.log(`  - Data Store: backend/data/mockData.js`);
  console.log(`  - Auth Routes: backend/routes/auth.js`);
  console.log(`  - Posts Routes: backend/routes/posts.js`);
  console.log(`[SERVER] Demo Account: admin / password123`);
});
