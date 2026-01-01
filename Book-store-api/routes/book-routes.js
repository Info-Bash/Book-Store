
const express = require('express');
const {
  getAllBook,
  getSingleBookById,
  addNewBook,
  updateBook,
  deleteBook
} = require('../controllers/book-controller')

// cerate express router
const router = express.Router();

// all routes that are related to books only
router.get('/get', getAllBook);
router.get('/get/:id', getSingleBookById);
router.post('/add', addNewBook);
router.put('/update/:id', updateBook);
router.delete('/delete/:id', deleteBook);

module.exports = router;