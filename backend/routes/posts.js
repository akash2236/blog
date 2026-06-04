import { Router } from 'express';
import { posts, addPost, deletePostById, updatePostById } from '../data/mockData.js';

const router = Router();

// Helper validation function
const validatePost = (title, content, author) => {
  const errors = [];
  if (!title || typeof title !== 'string') {
    errors.push('Title is required and must be a string');
  } else if (title.trim().length < 5) {
    errors.push('Title must be at least 5 characters long');
  }

  if (!content || typeof content !== 'string') {
    errors.push('Content is required and must be a string');
  } else if (content.trim().length < 20) {
    errors.push('Content must be at least 20 characters long');
  }

  if (!author || typeof author !== 'string' || author.trim().length === 0) {
    errors.push('Author is required');
  }

  return errors;
};

// GET /api/posts - Get all posts with pagination and search/filtering
router.get('/posts', (req, res) => {
  const { page, limit, search } = req.query;

  // Convert inputs and check for invalid parameters
  const pageInt = page ? parseInt(page, 10) : 1;
  const limitInt = limit ? parseInt(limit, 10) : 5;

  // Validation of page and limit parameters
  if (isNaN(pageInt) || pageInt <= 0) {
    return res.status(400).json({ error: 'Page number must be a positive integer' });
  }
  if (isNaN(limitInt) || limitInt <= 0) {
    return res.status(400).json({ error: 'Limit must be a positive integer' });
  }

  // Filter posts if search query is provided
  let filteredPosts = [...posts];
  if (search && typeof search === 'string') {
    const term = search.toLowerCase().trim();
    filteredPosts = filteredPosts.filter(
      post => post.title.toLowerCase().includes(term) || 
              post.content.toLowerCase().includes(term) ||
              post.author.toLowerCase().includes(term)
    );
  }

  // Sort posts by date (newest first)
  filteredPosts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const totalPosts = filteredPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / limitInt));

  // Handle case where page is greater than totalPages
  if (pageInt > totalPages && totalPosts > 0) {
    return res.status(400).json({ 
      error: `Page ${pageInt} does not exist. Total pages is ${totalPages}.`,
      totalPages,
      totalPosts
    });
  }

  // Slice for pagination
  const startIndex = (pageInt - 1) * limitInt;
  const endIndex = startIndex + limitInt;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  return res.json({
    posts: paginatedPosts,
    totalPosts,
    totalPages,
    currentPage: pageInt,
    limit: limitInt
  });
});

// GET /api/posts/:id - Get specific post by ID
router.get('/posts/:id', (req, res) => {
  const { id } = req.params;
  const post = posts.find(p => p.id === id);
  if (!post) {
    return res.status(404).json({ error: `Post with ID ${id} not found` });
  }
  return res.json(post);
});

// POST /api/posts - Create a new post
router.post('/posts', (req, res) => {
  const { title, content, author } = req.body;

  // Validation
  const errors = validatePost(title, content, author);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const newPost = {
    id: String(Date.now()),
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  const created = addPost(newPost);
  return res.status(201).json(created);
});

// PUT /api/posts/:id - Update an existing post
router.put('/posts/:id', (req, res) => {
  const { id } = req.params;
  const { title, content, author } = req.body;

  const postExists = posts.some(p => p.id === id);
  if (!postExists) {
    return res.status(404).json({ error: `Post with ID ${id} not found` });
  }

  // Validation
  const errors = validatePost(title, content, author);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const updated = updatePostById(id, {
    title: title.trim(),
    content: content.trim(),
    author: author.trim()
  });

  return res.json(updated);
});

// DELETE /api/posts/:id - Delete a post
router.delete('/posts/:id', (req, res) => {
  const { id } = req.params;
  const deleted = deletePostById(id);
  
  if (!deleted) {
    return res.status(404).json({ error: `Post with ID ${id} not found` });
  }

  return res.json({ message: 'Post successfully deleted', post: deleted });
});

export default router;
