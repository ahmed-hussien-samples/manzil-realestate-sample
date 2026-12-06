import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { faqs, services } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">{ar ? 'الخدمات' : 'Services'}</p>
              <h2>{ar ? 'بيع، شراء، تأجير. وكل واحدة بسعر مكتوب' : 'Selling, buying, letting. Each with a written fee'}</h2>
              <p>
                {ar
                  ? 'مفيش نسبة مخفية ولا رسوم بتظهر بعد التوقيع. الأرقام اللي تحت هي اللي بتدفعها.'
                  : 'No hidden percentage and no fee that appears after signature. The numbers below are what you pay.'}
              </p>
            </div>
            <Link className="btn" href={`/${locale}/contact`}>{ar ? 'اتكلم معانا' : 'Talk to us'}</Link>
          </div>
          <div className="services">
            {services.map((service) => (
              <article key={service.title.en} className="service">
                <h3>{service.title[locale]}</h3>
                <p>{service.body[locale]}</p>
                <ul className="list">
                  {service.points.map((point) => (
                    <li key={point.en}>{point[locale]}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="wrap narrow">
          <h2 style={{ fontSize: '1.7rem', marginBottom: '1rem' }}>{ar ? 'أسئلة قبل ما تبدأ' : 'Before you start'}</h2>
          {faqs.map((faq) => (
            <details key={faq.q.en} className="faq">
              <summary>{faq.q[locale]}</summary>
              <p>{faq.a[locale]}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
