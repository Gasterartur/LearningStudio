import Stripe from 'stripe';
import { COURSES } from '@/lib/courses';

const NAMES = {
  en: { math: 'Mathematics', physics: 'Physics', music: 'Music', growth: 'Personal growth', hypnosis: 'Hypnosis', control: 'Self-control' },
  de: { math: 'Mathematik', physics: 'Physik', music: 'Musik', growth: 'Persönliches Wachstum', hypnosis: 'Hypnose', control: 'Selbstbeherrschung' }
};

export async function POST(req) {
  const { courseId, locale } = await req.json();
  const lang = locale === 'de' ? 'de' : 'en';
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return Response.json({ error: 'bad course' }, { status: 400 });

  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const key = process.env.STRIPE_SECRET_KEY;

  // Demo mode: no key configured -> skip Stripe
  if (!key) return Response.json({ url: `${site}/${lang}/success?demo=1` });

  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    locale: lang,
    line_items: [{
      quantity: 1,
      price_data: { currency: 'eur', unit_amount: course.price, product_data: { name: NAMES[lang][course.id] } }
    }],
    metadata: { courseId: course.id },
    success_url: `${site}/${lang}/success`,
    cancel_url: `${site}/${lang}#courses`
  });
  return Response.json({ url: session.url });
}
