const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User } = require('./Model/model');
require('dotenv').config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/virtual-birthday');
    
    // Clear existing users
    await User.deleteMany({});
    
    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin User',
      email: 'admin@birthday.com',
      password: adminPassword,
      role: 'admin'
    });
    
    // Create regular user
    const userPassword = await bcrypt.hash('user123', 10);
    await User.create({
      name: 'Demo User',
      email: 'demo@birthday.com',
      password: userPassword,
      role: 'user'
    });
    
    console.log('✅ Test users created successfully!');
    console.log('Admin: admin@birthday.com / admin123');
    console.log('User: demo@birthday.com / user123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();