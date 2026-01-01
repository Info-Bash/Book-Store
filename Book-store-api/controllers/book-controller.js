const Book = require('../models/book')

const getAllBook = async (req, res) => {
  try {
    const getAllBooks = await Book.find({});
    if (getAllBooks?.length > 0) {
      res.status(200).json({
        success: true,
        message: 'List of Books fetched Successfully',
        data: getAllBooks,
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'No Book found in the collections'
      })
    }

  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something Went Wrong, please try again'
    })
  }
}

const getSingleBookById = async (req, res) => {
  try {
    const bookId = req.params.id;
    const getSingleBook = await Book.findById(bookId);

    if (!getSingleBook) {
      return res.status(404).json({
        success: false,
        message: 'Book with current ID is not Found'
      })
    }

    res.status(200).json({
      success: true,
      data: getSingleBook
    })
  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something Went Wrong, please try again'
    })
  }
}

const addNewBook = async (req, res) => {
  try {
    const newBookFormData = req.body;
    const newlyCreatedBook = await Book.create(newBookFormData);

    if (newlyCreatedBook) {
      res.status(201).json({
        success: true,
        message: 'Book added successfully',
        data: newlyCreatedBook,
      })
    }

  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something Went Wrong, please try again'
    })
  }
}

const updateBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const updatedBookDetails = req.body;
    const updatedBook = await Book.findByIdAndUpdate(bookId, updatedBookDetails, {new:true})

    if (!updatedBook){
      return res.status(404).json({
        success:false,
        message: 'Book Dose not Exist Anymore'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book updated Sucessfully',
      data: updatedBook
    });
    
  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something Went Wrong, please try again'
    })
  }
}

const deleteBook = async (req, res) => {
  try {
    const bookId = req.params.id;
    const deleteBook = await Book.findByIdAndDelete(bookId);

    if(!deleteBook){
      return res.status(404).json({
        success: false,
        message: "Book with the Id is not Found"
      })
    }

    res.status(200).json({
      success: true,
      message: 'Book Deleted Successfully',
      data: deleteBook
    })
    
  } catch (e) {
    console.log(e)
    res.status(500).json({
      success: false,
      message: 'Something Went Wrong, please try again'
    })
  }
}

module.exports = {
  getAllBook,
  getSingleBookById,
  addNewBook,
  updateBook,
  deleteBook
}