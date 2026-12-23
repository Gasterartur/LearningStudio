import Stripe from 'stripe';
import { COURSES, PLATFORM_FEE } from '@/lib/courses';
import en from '@/messages/en.json';
import de from '@/messages/de.json';

export async function POST(req) {
  const { courseId, locale } = await req.json();
  const lang = locale === 'de' ? 'de' : 'en';
  const course = COURSES.find(c => c.id === courseId);
  if (!course) return Response.json({ error: 'bad course' }, { status: 400 });

  const site = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ url: `${site}/${lang}/success?demo=1` }); // demo mode

  const stripe = new Stripe(key);
  const name = (lang === 'de' ? de : en).courses.items[course.id].t;

  // Marketplace split (Stripe Connect, destination charge):
  // learner pays the platform, Stripe forwards (price - fee) to the instructor's account.
  const split = course.stripeAccount
    ? { payment_intent_data: {
        application_fee_amount: Math.round(course.price * PLATFORM_FEE),
        transfer_data: { destination: course.stripeAccount }
      } }
    : {};

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    locale: lang,
    line_items: [{
      quantity: 1,
      price_data: { currency: 'eur', unit_amount: course.price, product_data: { name, description: course.by } }
    }],
    metadata: { courseId: course.id },
    ...split,
    success_url: `${site}/${lang}/success`,
    cancel_url: `${site}/${lang}#courses`
  });
  return Response.json({ url: session.url });
}
