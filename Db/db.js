const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb://localhost:27017/virtual-birthday');
    console.log(`🎂 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('⚠️ MongoDB not connected, using memory storage');
    // Continue without database for now
  }
};

module.exports = connectDB;