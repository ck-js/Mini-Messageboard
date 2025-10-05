const express = require('express');
const router = express.Router();

// Sample messages array
const messages = [
  { text: 'Hello world!', user: 'Alice', added: new Date() },
  { text: 'Express is awesome!', user: 'Bob', added: new Date() }
];

// GET home page
router.get('/', (req, res) => {
  res.render('index', { title: 'Mini Messageboard', messages });
});

// GET new message form
router.get('/new', (req, res) => {
  res.render('form', {title: 'New Message'})
});

module.exports = router;
