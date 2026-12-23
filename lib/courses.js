// Demo catalog (no database yet). Prices in cents; the server reads prices from here only.
// stripeAccount: the instructor's Stripe Connect account id (acct_...) once onboarded.
export const PLATFORM_FEE = 0.2; // platform keeps 20%, instructor gets 80%

export const DISCIPLINES = [
  { id: 'math', sym: '∑' }, { id: 'physics', sym: 'ψ' }, { id: 'music', sym: '♪' },
  { id: 'growth', sym: '↑' }, { id: 'hypnosis', sym: '◎' }, { id: 'control', sym: '∞' }
];

export const COURSES = [
  { id: 'calculus', d: 'math',     sym: '∫', price: 4900, lessons: 42, rating: 4.9, students: 1240, by: 'Dr. Lena Hoffmann', stripeAccount: null },
  { id: 'quantum',  d: 'physics',  sym: 'ψ', price: 5900, lessons: 38, rating: 4.8, students: 860,  by: 'Prof. Jonas Weber', stripeAccount: null },
  { id: 'harmony',  d: 'music',    sym: '♪', price: 4900, lessons: 36, rating: 4.9, students: 2100, by: 'Mira Sato',         stripeAccount: null },
  { id: 'habits',   d: 'growth',   sym: '↑', price: 3900, lessons: 24, rating: 4.7, students: 3400, by: 'Daniel Kraus',      stripeAccount: null },
  { id: 'hypnosis', d: 'hypnosis', sym: '◎', price: 6900, lessons: 30, rating: 4.8, students: 640,  by: 'Dr. Elif Arslan',   stripeAccount: null },
  { id: 'calm',     d: 'control',  sym: '∞', price: 3900, lessons: 22, rating: 4.9, students: 1800, by: 'Tom Becker',        stripeAccount: null },
  { id: 'piano',    d: 'music',    sym: '𝄞', price: 5900, lessons: 48, rating: 4.8, students: 990,  by: 'Anna Novak',        stripeAccount: null },
  { id: 'geometry', d: 'math',     sym: '△', price: 3900, lessons: 28, rating: 4.7, students: 520,  by: 'Lukas Brandt',      stripeAccount: null }
];
