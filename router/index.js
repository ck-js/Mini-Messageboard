const express = require('express');
const router = express.Router();

// Sample messages array
const messages = [
  { text: 'Hello world!', user: 'Alice', added: new Date() },
  { text: 'Express is awesome!', user: 'Bob', added: new Date() }
];

// mw to attach messages to res locals 
router.use((req, res, next) => {
res.locals.messages = messages;
next()

})
// GET home page
router.get('/', (req, res) => {
  res.render('index', { title: 'Mini Messageboard' });
});

// GET new message form
router.get('/new', (req, res) => {
  res.render('form', {title: 'New Message'})
});

router.post('/new', (req, res) => {

  const messageUser = req.body.user;
  const messageText = req.body.text;

  messages.push({ text: messageText, user: messageUser, added: new Date() });

  res.redirect('/')
})

router.get('/message/:id', (req, res) => {
const msgId = req.params.id;
const message = messages[msgId];
if (!message) {
  res.status(404).send("Message Not Found")
}
res.render('message-details', {
  title: 'Message Details',
  message: message
})




})
module.exports = router;
