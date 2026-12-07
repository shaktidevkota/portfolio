import { z } from 'zod';
import mongoose from 'mongoose';
import { ContactMessage } from '../models/index.js';
import { sendContactEmail, mailConfigured } from '../services/mailer.js';
import { clean } from '../utils/sanitize.js';
import { wrap } from '../middleware/index.js';

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(80),
  email: z.string().trim().email('Please enter a valid email').max(120),
  subject: z.string().trim().min(3, 'Please add a subject').max(120),
  message: z.string().trim().min(10, 'Message is too short').max(3000),
  website: z.string().max(0).optional(), // honeypot: real visitors never fill this
}).strict();

export const sendMessage = wrap(async (req, res) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    // Silently accept honeypot hits so bots learn nothing.
    if (req.body && req.body.website) return res.status(202).json({ ok: true, stored: false, emailed: false });
    return res.status(400).json({ error: 'Validation failed', details: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message })) });
  }
  const data = { name: clean(parsed.data.name), email: clean(parsed.data.email), subject: clean(parsed.data.subject), message: clean(parsed.data.message) };

  if (mongoose.connection.readyState !== 1 && !mailConfigured()) {
    return res.status(503).json({ error: 'Messaging is not available right now. Please use the email button instead.' });
  }

  let stored = false;
  let emailed = false;
  if (mongoose.connection.readyState === 1) {
    await ContactMessage.create({ ...data, ip: req.ip });
    stored = true;
  }
  try { emailed = await sendContactEmail(data); } catch (e) { console.error('Email send failed:', e.message); }

  if (!stored && !emailed) return res.status(502).json({ error: 'Your message could not be delivered. Please use the email button instead.' });
  res.status(201).json({ ok: true, stored, emailed });
});
