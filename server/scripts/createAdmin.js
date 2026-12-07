import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { AdminUser } from '../models/index.js';

const email = (process.env.ADMIN_EMAIL || '').toLowerCase();
const password = process.env.ADMIN_PASSWORD || '';
if (!email || password.length < 10) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (min 10 characters) in server/.env, then run again.');
  process.exit(1);
}
await mongoose.connect(process.env.MONGODB_URI);
const passwordHash = await bcrypt.hash(password, 12);
await AdminUser.findOneAndUpdate({ email }, { email, passwordHash }, { upsert: true });
console.log(`Admin ready: ${email}. You can now remove ADMIN_PASSWORD from .env.`);
await mongoose.disconnect();
