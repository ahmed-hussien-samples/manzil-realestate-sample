import type { Locale } from '@/lib/i18n';
import { process, stats } from '@/lib/content';
import type { Bi } from '@/lib/i18n';

const values: { t: Bi; d: Bi }[] = [
  { t: { en: 'The valuation is written down', ar: 'التقييم مكتوب' }, d: { en: 'With comparables and dates. You keep it whether or not you list with us.', ar: 'بالمقارنات والتواريخ. الملف بتاعك سواء اشتغلت معانا أو لأ.' } },
  { t: { en: 'The engineer goes before the deposit', ar: 'المهندس قبل العربون' }, d: { en: 'An independent engineer, paid by us, not by the seller.', ar: 'مهندس مستقل، إحنا اللي بندفعه مش البايع.' } },
  { t: { en: 'One agent per file', ar: 'وكيل واحد لكل ملف' }, d: { en: 'The same person answers your messages from the first call to the registration desk.', ar: 'نفس الشخص بيرد على رسايلك من أول مكالمة لحد مكتب التسجيل.' } },
];

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

const copy = {
  label: { en: 'The agency', ar: 'الوكالة' },
  title: { en: 'Nine people, one office, no call centre', ar: '٩ أفراد، مكتب واحد، ومفيش كول سنتر' },
  lead: {
    en: 'Manzil started in 2018 with two agents and a rented desk in Zamalek. Everyone is salaried, so nobody is chasing a commission split at your expense.',
    ar: 'منزل بدأت ٢٠١٨ بوكيلين ومكتب بالإيجار في الزمالك. كلنا براتب، فمحدش بيجري ورا عمولة على حسابك.',
  },
  valuesTitle: { en: 'Three rules we do not bend', ar: 'تلات قواعد مش بنكسّرها' },
};

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const l = (key: keyof typeof copy) => copy[key][locale];
  const ar = locale === 'ar';
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">{l('label')}</p>
              <h2>{l('title')}</h2>
              <p>{l('lead')}</p>
            </div>
          </div>
          <div className="stats">
            {stats.map((stat) => (
              <div key={stat.value} className="stat">
                <strong dir="ltr">{stat.value}</strong>
                <span>{stat.label[locale]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap">
          <h2 style={{ fontSize: '1.7rem', marginBottom: '1.2rem' }}>{l('valuesTitle')}</h2>
          <div className="services">
            {values.map((value) => (
              <article key={value.t.en} className="service">
                <h3>{value.t[locale]}</h3>
                <p>{value.d[locale]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 style={{ fontSize: '1.7rem', marginBottom: '1.2rem' }}>{ar ? 'الخطوات' : 'The four steps'}</h2>
          <div className="steps">
            {process.map((step) => (
              <div key={step.n} className="step">
                <span className="n">{step.n}</span>
                <h3>{step.title[locale]}</h3>
                <p>{step.body[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
