// server.js
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express(); // <-- yahi missing tha
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Serve frontend build
app.use(express.static(path.join(__dirname, '../frontend/build')));

// LOGIN
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing data' });

  const usersFile = path.join(__dirname, 'users.json');
  let users = [];
  if (fs.existsSync(usersFile)) users = JSON.parse(fs.readFileSync(usersFile));

  const existingUser = users.find(u => u.username === username && u.password === password);
  if (!existingUser) return res.status(400).json({ error: 'Invalid credentials' });

  res.json({ message: 'Login successful!' });
});

// SIGNUP
app.post('/api/signup', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing data' });

  const usersFile = path.join(__dirname, 'users.json');
  let users = [];
  if (fs.existsSync(usersFile)) users = JSON.parse(fs.readFileSync(usersFile));

  if (users.find(u => u.username === username)) 
      return res.status(400).json({ error: 'User already exists' });

  users.push({ username, password });
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

  res.json({ message: 'Signup successful!' });
});

// Catch-all to serve React frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
