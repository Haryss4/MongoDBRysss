const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Vacancy = require('./models/Vacancy');

connectDB();

const seed = async () => {
  try {
    await User.deleteMany();
    await Vacancy.deleteMany();

    const salt = await bcrypt.genSalt(10);

    const admin = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: await bcrypt.hash('admin123', salt),
      role: 'admin'
    });

    const member = new User({
      name: 'Member User',
      email: 'member@example.com',
      password: await bcrypt.hash('member123', salt),
      role: 'member'
    });

    const vacancies = [
      { title: 'Backend Developer', description: 'Node.js + MongoDB', company: 'Tech Corp' },
      { title: 'UI/UX Designer', description: 'Figma + Prototyping', company: 'Design Studio' }
    ];

    await admin.save();
    await member.save();
    await Vacancy.insertMany(vacancies);

    console.log('Seed data berhasil dimasukkan');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
