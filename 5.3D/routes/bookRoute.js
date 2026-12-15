const express = require('express');
const router = express.Router();

// Import all controllers via index.js
const Controllers = require('../controllers');

router.get('/', Controllers.bookController.getAllBooks);
router.get('/:id', Controllers.bookController.getBookById);

router.post('/', Controllers.bookController.createBook);
router.put('/:id', Controllers.bookController.updateBook);

module.exports = router;

//router.get('/_debug', (_req, res) => res.json({ ok: true }));

