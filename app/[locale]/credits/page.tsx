import type { Locale } from '@/lib/i18n';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

const items = [
  'Manzil is a sample template, not a real agency.',
  'Listings, prices, service charges, agents and reviews are fictional.',
  'Photographs are used under the Pexels and Unsplash licences.',
  'Typefaces: Bricolage Grotesque, Karla and Almarai, licensed under the SIL Open Font License.',
  'Built with Next.js and React. No tracking, no analytics, and no cookies beyond the theme and language choice.',
];

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap narrow">
        <p className="label">{ar ? 'التراخيص' : 'Credits'}</p>
        <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBlock: '0.5rem 1.1rem' }}>
          {ar ? 'إيه الحقيقي هنا، وإيه لأ' : 'What is real here, and what is not'}
        </h2>
        <ul className="list">
          {(ar
            ? [
                'منزل قالب تجريبي، مش وكالة حقيقية.',
                'الوحدات والأسعار ومصاريف العمارة والوكلاء والمراجعات خيالية.',
                'الصور مستخدمة بترخيص Pexels و Unsplash.',
                'الخطوط: Bricolage Grotesque و Karla و Almarai بترخيص SIL Open Font.',
                'مبني بـ Next.js و React. مفيش تتبع ولا تحليلات ولا كوكيز غير اختيار الثيم واللغة.',
              ]
            : items
          ).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="small muted" style={{ marginTop: '1.3rem' }}>
          {ar
            ? 'القالب من صنع أحمد حسين. نسخة لوكالتك بتاخد ألوان وخطوط وصور خاصة بيها.'
            : 'Template by Ahmed Hussien. A version for your own agency gets its own palette, type and photography.'}
        </p>
      </div>
    </section>
  );
}
