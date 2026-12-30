import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from './models/User.js';

await mongoose.connect(process.env.MONGO_URI);
await User.deleteMany({ email: 'admin@example.com' });
await User.create({
  name: 'Admin',
  email: 'admin@example.com',
  password: await bcrypt.hash('admin123', 12),
  role: 'admin',
});
console.log('Seeded admin@example.com / admin123');
await mongoose.disconnect();
