import 'dotenv/config';
import fs from 'fs';
import mongoose from 'mongoose';
import { Profile, Certificate, Research, Article, Skill } from '../models/index.js';

const seed = JSON.parse(fs.readFileSync(new URL('../data/seed.json', import.meta.url), 'utf8'));
const force = process.argv.includes('--force');

await mongoose.connect(process.env.MONGODB_URI);
await Profile.findOneAndUpdate({ key: 'main' }, { key: 'main', ...seed.profile }, { upsert: true });

async function fill(Model, rows, uniq) {
  if (force) await Model.deleteMany({});
  for (const row of rows) {
    const filter = uniq ? { [uniq]: row[uniq] } : { name: row.name, category: row.category };
    await Model.findOneAndUpdate(filter, row, { upsert: true });
  }
}
await fill(Skill, seed.skills);
await fill(Certificate, seed.certificates, 'title');
await fill(Research, seed.research, 'slug');
await fill(Article, seed.articles, 'slug');
console.log('Seed complete', force ? '(replaced existing content)' : '(existing records kept/updated by key)');
await mongoose.disconnect();
