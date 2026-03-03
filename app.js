// app.js
const express = require('express');
const { fetchUsers } = require('./users');

const app = express();
const PORT = process.env.PORT || 3000;

// Store users in memory (fetched once when server starts)
let users = [];

// Initialize users on server start
async function initializeUsers() {
  users = await fetchUsers();
  console.log(`Loaded ${users.length} users from API`);
}

// Route: GET /users - Returns all users
app.get('/users', (req, res) => {
  res.json(users);
});

// Route: GET /users/:id - Returns user by ID
app.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// Start the server after loading users
initializeUsers().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});