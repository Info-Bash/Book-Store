
const mongoose = require('mongoose');
require('dotenv').config()

const DBKEYLINK = process.env.DBKEYLINK;

if (!DBKEYLINK) {
  throw new Error('DBKEYLINK is missing')
}

const connectToDB = async () => {
  try {
    await mongoose.connect(DBKEYLINK);
    console.log('MongoDB is connected successfully')
  } catch (e) {
    console.error('MongoDB Connection failed', e)
    process.exit(1)
  }
}

module.exports = connectToDB;
