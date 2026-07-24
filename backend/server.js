const dotenv = require('dotenv');
dotenv.config();

const app = require('./src/app');
const connectDB = require('./src/config/db');
const seedAdmin = require('./src/seed/seedAdmin');

const PORT = process.env.PORT || 5000;

// Connect Database, Run Admin Seed & Start Server
connectDB().then(async () => {
  await seedAdmin();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
