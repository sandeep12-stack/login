const express = require('express');
const cors = require('cors');

const app = express();

// Hardcoded credentials
const username = "sandeep";
const password = "123";

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Login route - POST method
app.post('/login', function(req, res) {
  console.log('Login attempt:', req.body.username);
  
  // Check if username and password match
  if (req.body.username === username && req.body.password === password) {
    console.log('Login successful');
    res.send(true);
  } else {
    console.log('Login failed');
    res.send(false);
  }
});

// Start server
app.listen(5000, function() {
  console.log('Server Started on port 5000.....');
});