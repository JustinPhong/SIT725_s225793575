const mongoose = require('mongoose');
// 2. Define your schema and model

const BookSchema = new mongoose.Schema({
  id: {
    type: String,
    required: [true, 'Book ID is required'],
    unique: true,
    index: true
  },
  title: {
    type: String,
    trim: true,
    required: [true, 'Book title is required'],
    maxlength: [250, 'Book title must be at most 250 characters']

  },
  author: {
    type: String,
    trim: true,
    required: [true, 'Book author is required'],
    maxlength: [150, 'Book author must be at most 150 characters']
  },
  year: {
    type: Number,
    trim: true,
    required: [true, 'Book year is required'],
    validate: {
      validator: year =>
        Number.isInteger(year) &&
        year >= 1 &&
        year <= new Date().getFullYear(),
      message: 'Book year must be a whole number from 1 through the current year'
    }
  },
  genre: {
    type: String,
    trim: true,
    required: [true, 'Book genre is required'],
    maxlength: [80, 'Book genre must be at most 80 characters']
  },
  summary: {
    type: String,
    trim: true,
    required: [true, 'Book summary is required'],
    maxlength: [3000, 'Book summary must be at most 3000 characters']
  },
  price: {
    type: mongoose.Decimal128,
    required: [true, 'Book price is required'],
    validate: {
      validator: value => {
        const price = Number(value.toString());
        return Number.isFinite(price) && price >= 0;
      }, message: 'Book price must be non-negative number'
    },
    get: v => v?.toString()
  },   // store "12.50"
  currency: {
    type: String,
    required: [true, 'Book currency is required'],
    enum: {
      values: ['AUD'],
      message: 'Book currency must be AUD'
    },
    default: 'AUD'
  }
}, {
  toJSON: { getters: true, virtuals: false, transform(_doc, ret) { delete ret.__v; return ret; } },
  toObject: { getters: true, virtuals: false }
});
module.exports = mongoose.model('books', BookSchema);