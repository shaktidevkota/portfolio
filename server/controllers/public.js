import { Profile, Certificate, Research, Article, Skill } from '../models/index.js';
import { wrap } from '../middleware/index.js';

export const getProfile = wrap(async (_req, res) => {
  const profile = await Profile.findOne({ key: 'main' }).lean();
  res.json(profile || null);
});
export const getSkills = wrap(async (_req, res) => res.json(await Skill.find().sort({ category: 1, order: 1 }).lean()));
export const getCertificates = wrap(async (_req, res) => res.json(await Certificate.find({ published: true }).sort({ order: 1 }).lean()));
export const getResearch = wrap(async (_req, res) => res.json(await Research.find({ published: true }).sort({ order: 1 }).lean()));
export const getResearchOne = wrap(async (req, res) => {
  const doc = await Research.findOne({ slug: String(req.params.slug), published: true }).lean();
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});
export const getArticles = wrap(async (_req, res) => res.json(await Article.find({ published: true }).sort({ publishedAt: -1 }).lean()));
export const getArticle = wrap(async (req, res) => {
  const doc = await Article.findOne({ slug: String(req.params.slug), published: true }).lean();
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});
