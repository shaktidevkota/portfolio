import mongoose from 'mongoose';
const { Schema, model } = mongoose;
const opts = { timestamps: true };

const Profile = model('Profile', new Schema({
  key: { type: String, default: 'main', unique: true },
  name: { type: String, required: true },
  label: String,
  headline: String,
  designation: String,
  intro: String,
  availability: String,
  about: [String],
  highlights: [{ label: String, value: String }],
  education: [{ degree: String, institution: String, college: String, place: String, period: String, grade: String, track: String }],
  experience: [{ role: String, organization: String, location: String, period: String, duration: String, department: String, summary: String, responsibilities: [String] }],
  languages: [String],
  interests: [String],
  contact: { email: String, phone: String, location: String, linkedin: String },
}, opts));

const Certificate = model('Certificate', new Schema({
  title: { type: String, required: true, trim: true },
  issuer: { type: String, required: true, trim: true },
  category: { type: String, default: 'Certificate' },
  issuedDate: String,
  description: String,
  skills: [String],
  imageUrl: String,
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
}, opts));

const block = new Schema({ heading: String, paragraphs: [String], bullets: [String] }, { _id: false });

const Research = model('Research', new Schema({
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  title: { type: String, required: true },
  category: { type: String, default: 'Business Studies' },
  authorship: { type: String, default: 'Individual' },
  period: String,
  summary: String,
  sections: [block],
  chart: { title: String, note: String, max: Number, items: [{ label: String, value: Number }] },
  skills: [String],
  relatedArticles: [String],
  order: { type: Number, default: 0 },
  published: { type: Boolean, default: true },
}, opts));

const content = new Schema({ type: { type: String, enum: ['h2', 'p', 'ul', 'quote'], required: true }, text: String, items: [String] }, { _id: false });

const Article = model('Article', new Schema({
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  title: { type: String, required: true },
  excerpt: String,
  category: { type: String, default: 'Professional Development' },
  content: [content],
  readingMinutes: Number,
  publishedAt: Date,
  relatedResearch: String,
  sourceNote: String,
  published: { type: Boolean, default: true },
}, opts));

const Skill = model('Skill', new Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  order: { type: Number, default: 0 },
}, opts));

const ContactMessage = model('ContactMessage', new Schema({
  name: String, email: String, subject: String, message: String,
  emailed: { type: Boolean, default: false },
  ip: String,
}, opts));

const AdminUser = model('AdminUser', new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
}, opts));

export { Profile, Certificate, Research, Article, Skill, ContactMessage, AdminUser };
