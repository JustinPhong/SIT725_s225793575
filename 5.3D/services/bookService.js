const bookItems = require('../models/bookModel');

async function getAllBooks() {
  return bookItems.find({}).lean({ getters: true });
}

async function getBookById(id) {
  return bookItems.findOne({ id });
}
  
async function createBook(bookData) {
  return bookItems.create(bookData);
}

async function updateBook(id, changes) {
  const book = await bookItems.findOne({ id });

  if (!book) {
    return null;
  }

  book.set(changes);
  return book.save();
}

  module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook
  };
  