const bookItems = require('../models/bookModel');

async function getAllBooks() {
  return bookItems.find({}).lean({ getters: true });
}

async function getBookById(id) {
  return bookItems.findOne({ id });
}
  
  module.exports = {
    getAllBooks,
    getBookById
  };
  