const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');
const User = require('../models/User');

dotenv.config({ path: path.join(__dirname, '../../.env') });

const seedAdmin = async () => {
  try {
    const adminEmail = 'shivanshshrivastava8989@gmail.com';
    const adminPassword = 'shivansh123';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log(`ℹ️ Admin user (${adminEmail}) already exists. Skipping seed.`);
      return existingAdmin;
    }

    // Create default admin user (password is automatically hashed by User schema pre-save hook)
    const admin = await User.create({
      name: 'System Administrator',
      email: adminEmail,
      password: adminPassword,
      role: 'ADMIN',
      bio: 'Default Administrator Account'
    });

    console.log(`✅ Default Admin user (${adminEmail}) created successfully.`);
    return admin;
  } catch (error) {
    console.error(`❌ Error seeding admin user: ${error.message}`);
    throw error;
  }
};

// Allow standalone CLI execution
if (require.main === module) {
  const connectDB = require('../config/db');
  connectDB().then(async () => {
    await seedAdmin();
    await mongoose.connection.close();
    process.exit(0);
  });
}

module.exports = seedAdmin;
