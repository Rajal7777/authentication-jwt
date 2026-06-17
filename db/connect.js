const mongoose = require("mongoose");

const connectDB = async (url) => {
  return mongoose.connect();
};

module.exports = connectDB;
