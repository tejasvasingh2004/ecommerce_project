const express = require('express');
const router = express.Router();
const db = require('../db/knex');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Register
router.post('/register', async (req, res) => {
  console.log("hello")
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  try {
    const [user] = await db('users')
      .insert({ name, email, password: hashed })
      .returning(['id', 'name', 'email']);

    res.status(201).json(user);
  } catch (err) {
    console.log('Register error:', err);

    if (err.code === '23505') {
      res.status(400).json({ error: 'Email already exists' });
    } else {
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const [user] = await db('users').where({ email });
  if (!user) return res.status(400).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Protected route example
router.get('/me', require('../middleware/route/verifytoken'), async (req, res) => {
  const [user] = await db('users').where({ id: req.userId }).select('id', 'name', 'email');
  res.json(user);
});

module.exports = router;
