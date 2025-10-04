require('dotenv').config({ path: __dirname + '/.env' });
const bcrypt = require('bcryptjs');
const { User, sequelize } = require('./models');

const seedAdmin = async () => {
  try {
    // Sync database
    await sequelize.sync({ force: false });
    console.log('Database synced');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ where: { role: 'admin' } });
    if (existingAdmin) {
      console.log('Admin user already exists');
      console.log('Email: admin@example.com');
      console.log('Password: admin123');
      return;
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const adminUser = await User.create({
      name: 'System Administrator Account',
      email: 'admin@example.com',
      password: hashedPassword,
      address: 'Admin Address',
      role: 'admin',
    });

    console.log('Admin user created successfully');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
  } catch (error) {
    console.error('Error seeding admin user:', error);
  } finally {
    await sequelize.close();
  }
};

seedAdmin();
