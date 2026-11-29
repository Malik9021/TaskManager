const mongoose = require("mongoose")
const dotenv = require('dotenv')

// load dotenv
dotenv.config()

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.mongo_uri)
    console.log(`MongoDB Connected: ${conn.connection.port}`)
  }
  catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = connectDB