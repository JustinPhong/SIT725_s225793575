// Import the service
const bookService = require('../services/bookService');
const createBookFields = new Set([
  'id', 'title', 'author', 'year', 'genre', 'summary', 'price'
]);

exports.createBook = async (req, res, next) => {
  const bookData = req.body;

  if (!bookData || typeof bookData !== 'object' || Array.isArray(bookData)) {
    return res.status(400).json({ message: 'Send a JSON object with book fields' });
  }

  const unexpectedFields = Object.keys(bookData)
    .filter(field => !createBookFields.has(field));

  if (unexpectedFields.length > 0) {
    return res.status(400).json({
      message: `Unexpected fields: ${unexpectedFields.join(', ')}`
    });
  }

  try {
    const book = await bookService.createBook(bookData);
    return res.status(201).json({
      statusCode: 201,
      data: book,
      message: 'Book created'
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Book ID already exists' });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Book validation failed',
        errors: Object.values(err.errors).map(error => error.message)
      });
    }

    return next(err);
  }
};

//Controller uses the service to get data
exports.getAllBooks = async (_req, res, next) => {
  try {
    const items = await bookService.getAllBooks();
    res.status(200).json({
      statusCode: 200,
      data: items,
      message: 'Books retrieved using service'
    });
  } catch (err) {
    next(err);
  }
};

exports.getBookById = async (req, res, next) => {
  try {
    const bookId = req.params.id;
    const book = await bookService.getBookById(bookId);
    if (!book) {
      return res.status(404).json({
        statusCode: 404,
        message: 'Book not found'
      });
    }
    res.status(200).json({
      statusCode: 200,
      data: book,
      message: 'Book retrieved successfully'
    });
  } catch (err) {
    next(err);
  }
};

exports.createBook = async (req, res, next) => {
  const bookData = req.body;

  if (!bookData || typeof bookData !== 'object' || Array.isArray(bookData)) {
    return res.status(400).json({ message: 'Send a JSON object with book fields' });
  }

  const unexpectedFields = Object.keys(bookData)
    .filter(field => !createBookFields.has(field));

  if (unexpectedFields.length > 0) {
    return res.status(400).json({
      message: `Unexpected fields: ${unexpectedFields.join(', ')}`
    });
  }

  try {
    const book = await bookService.createBook(bookData);
    return res.status(201).json({
      statusCode: 201,
      data: book,
      message: 'Book created'
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Book ID already exists' });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Book validation failed',
        errors: Object.values(err.errors).map(error => error.message)
      });
    }

    return next(err);
  }
};

exports.updateBook = async (req, res, next) => {
  const changes = req.body;

  if (!changes || typeof changes !== 'object' || Array.isArray(changes)) {
    return res.status(400).json({ message: 'Send a JSON object with book fields' });
  }

  const fields = Object.keys(changes);

  if (fields.length === 0) {
    return res.status(400).json({ message: 'Provide at least one field to update' });
  }

  if (fields.includes('id')) {
    return res.status(400).json({ message: 'Book ID cannot be changed' });
  }

  const unexpectedFields = fields.filter(field => !createBookFields.has(field));

  if (unexpectedFields.length > 0) {
    return res.status(400).json({
      message: `Unexpected fields: ${unexpectedFields.join(', ')}`
    });
  }

  try {
    const book = await bookService.updateBook(req.params.id, changes);

    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    return res.status(200).json({
      statusCode: 200,
      data: book,
      message: 'Book updated'
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Book validation failed',
        errors: Object.values(err.errors).map(error => error.message)
      });
    }

    return next(err);
  }
};
