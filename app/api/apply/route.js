import Stripe from 'stripe';
import { DISCIPLINES } from '@/lib/courses';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || '').trim().slice(0, 120);
  const email = String(b.email || '').trim().slice(0, 200);
  const pitch = String(b.pitch || '').trim().slice(0, 1000);
  const topic = String(b.topic || '').trim().slice(0, 140);
  // Course outline: one module per line, empty lines dropped.
  const content = String(b.content || '').slice(0, 4000)
    .split(/\r?\n/).map(s => s.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim()).filter(Boolean).slice(0, 40);
  const discipline = DISCIPLINES.some(d => d.id === b.discipline) ? b.discipline : null;
  const lang = b.locale === 'de' ? 'de' : 'en';
  if (!name || !EMAIL.test(email) || !pitch || !topic || !content.length || !discipline) {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  // TODO: store the application (database / email to the team).
  console.log('[apply]', { name, email, discipline, topic, pitch, content });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ ok: true, demo: true });

  // With Stripe configured: create a Connect Express account and send the
  // instructor straight into payout onboarding.
  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const stripe = new Stripe(key);
  const account = await stripe.accounts.create({
    type: 'express',
    email,
    business_profile: { product_description: `Online course (${discipline}): ${topic}` },
    metadata: { name, discipline, topic }
  });
  console.log('[apply] stripe account', account.id); // TODO: persist with the application
  const link = await stripe.accountLinks.create({
    account: account.id,
    type: 'account_onboarding',
    refresh_url: `${site}/${lang}#apply`,
    return_url: `${site}/${lang}/success?type=teach`
  });
  return Response.json({ ok: true, url: link.url });
}
