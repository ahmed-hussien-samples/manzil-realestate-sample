import Link from 'next/link';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n';
import { listings } from '@/lib/content';
import { EnquiryForm } from '@/components/EnquiryForm';

export function generateStaticParams() {
  return locales.flatMap((locale) => listings.map((listing) => ({ locale, slug: listing.slug })));
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const listing = listings.find((item) => item.slug === slug);
  if (!listing) notFound();
  const ar = locale === 'ar';

  return (
    <section className="section">
      <div className="wrap">
        <Link className="label" href={`/${locale}/listings`}>{ar ? 'كل الوحدات' : 'All listings'}</Link>
        <div className="detail-top">
          <div>
            <img src={listing.image} alt="" />
            <h1>{listing.title[locale]}</h1>
            <p className="muted">{listing.area[locale]} · {listing.floor[locale]}</p>
            <p className="price-big" dir="ltr" style={{ marginBlock: '0.8rem' }}>{listing.price}</p>
            <p style={{ maxWidth: '56ch' }}>{listing.summary[locale]}</p>
            <dl className="facts">
              {listing.facts.map((fact) => (
                <div key={fact.label.en}>
                  <dt>{fact.label[locale]}</dt>
                  <dd>{fact.value[locale]}</dd>
                </div>
              ))}
            </dl>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.7rem' }}>{ar ? 'اللي لازم تعرفه' : 'What you should know'}</h3>
            <ul className="list">
              {listing.notes.map((note) => (
                <li key={note.en}>{note[locale]}</li>
              ))}
            </ul>
          </div>
          <EnquiryForm locale={locale} subject={`${listing.title[locale]} · ${listing.area[locale]}`} />
        </div>
        <div style={{ marginTop: '3rem' }}>
          <p className="label" style={{ marginBottom: '0.9rem' }}>{ar ? 'وحدات تانية' : 'Other files'}</p>
          <div className="grid">
            {listings.filter((item) => item.slug !== listing.slug).slice(0, 3).map((item) => (
              <Link key={item.slug} className="listing" href={`/${locale}/listings/${item.slug}`}>
                <div className="listing-media">
                  <img src={item.image} alt="" />
                  <span className="listing-kind">{item.kind[locale]}</span>
                </div>
                <div className="listing-body">
                  <h3>{item.title[locale]}</h3>
                  <p className="listing-area">{item.area[locale]}</p>
                  <p className="listing-price" dir="ltr">{item.price}</p>
                  <div className="spec">
                    <span><b>{item.beds || '—'}</b> {ar ? 'غرف' : 'beds'}</span>
                    <span><b>{item.baths}</b> {ar ? 'حمام' : 'baths'}</span>
                    <span><b>{item.size}</b></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
