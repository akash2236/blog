import { Router } from 'express';
import { DEMO_USER } from '../data/mockData.js';

const router = Router();

// POST /api/login - Demo login endpoint
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  if (username.toLowerCase() === DEMO_USER.username && password === DEMO_USER.password) {
    // Generate a simple dummy token for client-side authentication simulation
    const mockToken = `demo-jwt-token-xyz-${Date.now()}`;
    return res.json({
      success: true,
      message: 'Login successful',
      token: mockToken,
      user: {
        username: DEMO_USER.username,
        name: DEMO_USER.name,
        avatar: DEMO_USER.avatar
      }
    });
  }

  return res.status(401).json({ error: 'Invalid username or password. Hint: admin / password123' });
});

export default router;
