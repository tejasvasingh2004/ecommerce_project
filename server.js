const express = require('express');
const app = express();
const authRoutes = require('./routes/auth');

app.use(express.json());
app.get('/', async (req,res) => { 
  try {
    console.log("hello")
    return res.status(200).json({ error: 'Internal server error' });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});
app.use('/api/auth', authRoutes);
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
