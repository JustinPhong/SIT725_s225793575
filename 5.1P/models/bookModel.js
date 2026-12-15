const mongoose = require('mongoose');
// 2. Define your schema and model

const BookSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  year: { type: Number, required: true },
  genre: { type: String, required: true },
  summary: { type: String, required: true }
}, {
  toJSON: { getters: true, virtuals: false, transform(_doc, ret) { delete ret.__v; return ret; } },
  toObject: { getters: true, virtuals: false }
});
module.exports = mongoose.model('Book', BookSchema);