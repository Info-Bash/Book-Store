require('dotenv').config()
const express = require('express');
const connectToDB = require('./database/db');
const bookRouter = require('./routes/book-routes')

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to the Database
connectToDB();

//middlewear - > Express.json()
app.use(express.json());

// Routes here
app.use('/api/books', bookRouter);


app.listen(PORT, () => {
  console.log(`Server is now running on port ${PORT}`)
});