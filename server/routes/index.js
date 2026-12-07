import { Router } from 'express';
import * as pub from '../controllers/public.js';
import * as admin from '../controllers/admin.js';
import { sendMessage } from '../controllers/contact.js';
import { requireAuth, contactLimiter, loginLimiter, upload } from '../middleware/index.js';

const r = Router();

r.get('/health', (_req, res) => res.json({ ok: true }));
r.get('/profile', pub.getProfile);
r.get('/skills', pub.getSkills);
r.get('/certificates', pub.getCertificates);
r.get('/research', pub.getResearch);
r.get('/research/:slug', pub.getResearchOne);
r.get('/articles', pub.getArticles);
r.get('/articles/:slug', pub.getArticle);
r.post('/contact', contactLimiter, sendMessage);

r.post('/auth/login', loginLimiter, admin.login);

r.use('/admin', requireAuth);
r.get('/admin/profile', admin.getAdminProfile);
r.put('/admin/profile', admin.saveProfile);
r.get('/admin/messages', admin.messages);
r.post('/admin/upload', upload.single('image'), admin.uploadImage);
r.get('/admin/:resource', admin.list);
r.post('/admin/:resource', admin.create);
r.put('/admin/:resource/:id', admin.update);
r.delete('/admin/:resource/:id', admin.remove);

export default r;
