import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { AdminUser, Profile, Certificate, Research, Article, Skill, ContactMessage } from '../models/index.js';
import { wrap } from '../middleware/index.js';

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1).max(200) }).strict();

export const login = wrap(async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const user = await AdminUser.findOne({ email: email.toLowerCase() });
  // Compare even when the user is missing to keep timing similar.
  const hash = user?.passwordHash || '$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinva';
  const ok = await bcrypt.compare(password, hash);
  if (!user || !ok) return res.status(401).json({ error: 'Incorrect email or password' });
  const token = jwt.sign({ sub: String(user._id), email: user.email }, process.env.JWT_SECRET, { expiresIn: '8h' });
  res.json({ token, email: user.email });
});

const resources = { certificates: Certificate, research: Research, articles: Article, skills: Skill };
const strip = (body) => {
  const { _id, __v, createdAt, updatedAt, ...rest } = body || {};
  return rest;
};
const model = (req, res) => {
  const M = resources[req.params.resource];
  if (!M) res.status(404).json({ error: 'Unknown resource' });
  return M;
};

export const list = wrap(async (req, res) => { const M = model(req, res); if (M) res.json(await M.find().sort({ createdAt: 1 }).lean()); });
export const create = wrap(async (req, res) => { const M = model(req, res); if (M) res.status(201).json(await M.create(strip(req.body))); });
export const update = wrap(async (req, res) => {
  const M = model(req, res); if (!M) return;
  const doc = await M.findByIdAndUpdate(req.params.id, { $set: strip(req.body) }, { new: true, runValidators: true });
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});
export const remove = wrap(async (req, res) => {
  const M = model(req, res); if (!M) return;
  const doc = await M.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

export const getAdminProfile = wrap(async (_req, res) => res.json(await Profile.findOne({ key: 'main' }).lean()));
export const saveProfile = wrap(async (req, res) => {
  const doc = await Profile.findOneAndUpdate({ key: 'main' }, { $set: strip(req.body) }, { new: true, upsert: true, runValidators: true });
  res.json(doc);
});
export const messages = wrap(async (_req, res) => res.json(await ContactMessage.find().sort({ createdAt: -1 }).limit(200).lean()));
export const uploadImage = (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image received' });
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
};
