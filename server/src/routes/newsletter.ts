import type { FastifyInstance } from 'fastify';
import { randomBytes, createHash } from 'node:crypto';
import { z } from 'zod';
import { query } from '../db/pool';
import { sendNewsletterMail } from '../newsletter/mail';
const hash = (s: string) => createHash('sha256').update(s).digest('hex');
const token = () => randomBytes(32).toString('hex');
const signup = z.object({ email: z.string().trim().email().max(255).transform(s => s.toLowerCase()), name: z.string().trim().max(100).optional(), consent: z.literal(true) });
const tokenSchema = z.object({ token: z.string().regex(/^[a-f0-9]{64}$/) });
export async function newsletterRoutes(app: FastifyInstance) {
  app.post('/newsletter/subscribe', { config: { rateLimit: { max: 10, timeWindow: '1 minute' } } }, async (req, reply) => {
    const parsed = signup.safeParse(req.body);
    if (!parsed.success) return reply.code(400).send({message:'Valid email and consent required.'});
    const {email,name} = parsed.data;
    const base = process.env.NEWSLETTER_PUBLIC_URL;
    if (!base) return reply.code(503).send({message:'Newsletter temporarily unavailable.'});
    const confirm = token(), unsubscribe = token();
    const result = await query(`INSERT INTO newsletter_subscribers(email,name,confirmation_hash,confirmation_expires_at,unsubscribe_hash,consent_at,last_requested_at)
      VALUES($1,$2,$3,now()+interval '24 hours',$4,now(),now())
      ON CONFLICT(email) DO UPDATE SET name=excluded.name, confirmation_hash=excluded.confirmation_hash,
      confirmation_expires_at=excluded.confirmation_expires_at, unsubscribe_hash=excluded.unsubscribe_hash,
      consent_at=now(), last_requested_at=now(), is_confirmed=false, unsubscribed_at=NULL
      WHERE (NOT newsletter_subscribers.is_confirmed OR newsletter_subscribers.unsubscribed_at IS NOT NULL)
      AND (newsletter_subscribers.last_requested_at IS NULL OR newsletter_subscribers.last_requested_at < now()-interval '1 minute') RETURNING id`, [email,name || null,hash(confirm),hash(unsubscribe)]);
    if (result.rowCount) {
      try { await sendNewsletterMail(email,'Confirm your FakeIntellect subscription',`Confirm: ${base}/api/v1/newsletter/confirm?token=${confirm}\nUnsubscribe: ${base}/api/v1/newsletter/unsubscribe?token=${unsubscribe}`); }
      catch { await query('UPDATE newsletter_subscribers SET last_requested_at=NULL WHERE confirmation_hash=$1',[hash(confirm)]); return reply.code(503).send({message:'Email delivery unavailable. Please retry.'}); }
    }
    return reply.code(202).send({message:'If eligible, check your inbox for confirmation.'});
  });
  for (const action of ['confirm','unsubscribe'] as const) {
    app.get(`/newsletter/${action}`, async (req,reply) => {
      const p=tokenSchema.safeParse(req.query); if(!p.success) return reply.code(400).send('Invalid link');
      return reply.header('Referrer-Policy','no-referrer').header('Cache-Control','no-store').type('text/html').send(`<html><body><h1>FakeIntellect newsletter</h1><form method="post" enctype="text/plain"><button type="submit">${action==='confirm'?'Confirm subscription':'Unsubscribe'}</button></form></body></html>`);
    });
    app.post(`/newsletter/${action}`, async (req,reply) => {
      const p=tokenSchema.safeParse(req.query); if(!p.success) return reply.code(400).send('Invalid link');
      const sql=action==='confirm' ? `UPDATE newsletter_subscribers SET is_confirmed=true,confirmed_at=now(),confirmation_hash=NULL WHERE confirmation_hash=$1 AND confirmation_expires_at>now() AND unsubscribed_at IS NULL` : `UPDATE newsletter_subscribers SET is_confirmed=false,unsubscribed_at=now(),confirmation_hash=NULL WHERE unsubscribe_hash=$1`;
      const result=await query(sql,[hash(p.data.token)]);
      return reply.header('Cache-Control','no-store').type('text/html').code(result.rowCount?200:400).send(result.rowCount?(action==='confirm'?'Subscription confirmed':'Unsubscribed'):'Invalid or expired link');
    });
  }
}
