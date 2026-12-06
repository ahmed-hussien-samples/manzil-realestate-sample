import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { areas, listings } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function AreasPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="label">{ar ? 'المناطق' : 'Areas'}</p>
            <h2>{ar ? 'أربع مناطق، بنعرف شوارعها' : 'Four areas, street by street'}</h2>
            <p>
              {ar
                ? 'بنشتغل في الأربع مناطق دي بس. المنطقة اللي مش بنعرفها من جوه، مش بنبيع فيها.'
                : 'We work in these four areas only. If we do not know a neighbourhood from the inside, we do not sell in it.'}
            </p>
          </div>
        </div>
        <table className="areas">
          <thead>
            <tr>
              <th>{ar ? 'المنطقة' : 'Area'}</th>
              <th>{ar ? 'السعر للمتر' : 'Range per m²'}</th>
              <th>{ar ? 'شكلها إيه' : 'What it is like'}</th>
              <th>{ar ? 'وحدات' : 'Listings'}</th>
            </tr>
          </thead>
          <tbody>
            {areas.map((area) => {
              const count = listings.filter((listing) => listing.area.en.startsWith(area.name.en)).length;
              return (
                <tr key={area.name.en}>
                  <td><strong>{area.name[locale]}</strong></td>
                  <td dir="ltr">{area.price[locale]}</td>
                  <td className="muted">{area.line[locale]}</td>
                  <td>{count || '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="cta" style={{ marginTop: '2.4rem' }}>
          <div>
            <h2>{ar ? 'مش عارف تختار منطقة؟' : 'Not sure which area?'}</h2>
            <p>{ar ? 'ابعتلنا ميزانيتك وطريقة حياتك، وهنقولك أنهي منطقة تناسبك.' : 'Send the budget and how you live. We will tell you which area fits.'}</p>
          </div>
          <Link className="btn btn--ochre" href={`/${locale}/contact`}>{ar ? 'كلم وكيل' : 'Talk to an agent'}</Link>
        </div>
      </div>
    </section>
  );
}
