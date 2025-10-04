const bcrypt = require('bcryptjs');
const { User } = require('./models');

const seedUsers = async () => {
  try {
    const users = [
      {
        name: 'Johnathan Doe Example',
        email: 'john@example.com',
        password: 'Password1!',
        address: '123 Main St',
        role: 'user',
      },
      {
        name: 'Jane Smith Example',
        email: 'jane@example.com',
        password: 'Password1!',
        address: '456 Oak Ave',
        role: 'store_owner',
      },
      {
        name: 'Admin User Example',
        email: 'admin@example.com',
        password: 'Admin123!',
        address: '789 Pine Rd',
        role: 'admin',
      },
    ];

    for (const userData of users) {
      const existingUser = await User.findOne({ where: { email: userData.email } });
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        await User.create({
          ...userData,
          password: hashedPassword,
        });
        console.log(`User ${userData.email} created.`);
      } else {
        console.log(`User ${userData.email} already exists.`);
      }
    }
    console.log('User seeding completed.');
  } catch (error) {
    console.error('Error seeding users:', error);
  }
};

seedUsers();
