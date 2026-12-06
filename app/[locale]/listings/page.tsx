import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { listings } from '@/lib/content';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ListingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  const sale = listings.filter((listing) => listing.kind.en === 'For sale');
  const rent = listings.filter((listing) => listing.kind.en !== 'For sale');

  const render = (items: typeof listings) => (
    <div className="grid">
      {items.map((listing) => (
        <Link key={listing.slug} className="listing" href={`/${locale}/listings/${listing.slug}`}>
          <div className="listing-media">
            <img src={listing.image} alt="" />
            <span className="listing-kind">{listing.kind[locale]}</span>
          </div>
          <div className="listing-body">
            <h3>{listing.title[locale]}</h3>
            <p className="listing-area">{listing.area[locale]}</p>
            <p className="listing-price" dir="ltr">{listing.price}</p>
            <div className="spec">
              <span><b>{listing.beds || '—'}</b> {ar ? 'غرف' : 'beds'}</span>
              <span><b>{listing.baths}</b> {ar ? 'حمام' : 'baths'}</span>
              <span><b>{listing.size}</b></span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">{ar ? 'الوحدات' : 'Listings'}</p>
              <h2>{ar ? 'كل الوحدات المتاحة دلوقتي' : 'Everything on the books right now'}</h2>
              <p>
                {ar
                  ? 'الأرقام دي من ملفات شغالين عليها فعلًا. لو وحدة اتسابت أو اتباعت، بتتشال من هنا في نفس اليوم.'
                  : 'These are live files, not stock. When a flat is withdrawn or sold it comes off this page the same day.'}
              </p>
            </div>
          </div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>{ar ? 'للبيع' : 'For sale'}</h3>
          {render(sale)}
          <h3 style={{ fontSize: '1.15rem', marginBlock: '2.4rem 1rem' }}>{ar ? 'للإيجار' : 'For rent'}</h3>
          {render(rent)}
        </div>
      </section>
    </>
  );
}
