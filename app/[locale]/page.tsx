import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { areas, listings, process, reviews, services, stats } from '@/lib/content';

const copy = {
  label: { en: 'Cairo · Giza · Alexandria', ar: 'القاهرة · الجيزة · الإسكندرية' },
  h1a: { en: 'Property valued from', ar: 'عقار بيتقيّم من' },
  h1b: { en: 'sales that closed', ar: 'مبيعات تمّت فعلًا' },
  lead: {
    en: 'Not from asking prices. We send the comparables, check the paperwork before anyone pays a deposit, and put one agent on your file from first call to registration.',
    ar: 'مش من أسعار الطلب. بنبعت المقارنات، ونراجع الورق قبل أي عربون، ووكيل واحد على ملفك من أول مكالمة للتسجيل.',
  },
  searchArea: { en: 'Area', ar: 'المنطقة' },
  searchType: { en: 'Type', ar: 'النوع' },
  searchBudget: { en: 'Budget', ar: 'الميزانية' },
  searchCta: { en: 'Show listings', ar: 'اعرض الوحدات' },
  featured: { en: 'On the market now', ar: 'معروض حالًا' },
  featuredLead: { en: 'Six files we are working this month. Every one has a floor plan and a service charge figure before you visit.', ar: 'ست ملفات شغالين عليها الشهر ده. كل واحدة معاها بلان ورقم مصاريف العمارة قبل ما تزور.' },
  allListings: { en: 'All listings', ar: 'كل الوحدات' },
  processLabel: { en: 'How we work', ar: 'طريقة شغلنا' },
  processTitle: { en: 'Four steps, in this order', ar: 'أربع خطوات، بالترتيب ده' },
  areasLabel: { en: 'Areas', ar: 'المناطق' },
  areasTitle: { en: 'Where we actually work', ar: 'المناطق اللي بنشتغل فيها فعلًا' },
  areaCol: { en: 'Area', ar: 'المنطقة' },
  priceCol: { en: 'Range per m²', ar: 'السعر للمتر' },
  whatCol: { en: 'What it is like', ar: 'شكلها إيه' },
  quotesLabel: { en: 'Clients', ar: 'العملاء' },
  quotesTitle: { en: 'Three files, three outcomes', ar: 'تلات ملفات، تلات نتايج' },
  ctaTitle: { en: 'Tell us the area and the budget. We will tell you what it buys.', ar: 'قوللنا المنطقة والميزانية. هنقولك تجيب إيه.' },
  ctaLead: { en: 'No registration, no newsletter, no list to be sold to.', ar: 'مفيش تسجيل ولا نشرة ولا قايمة تتباع.' },
  cta: { en: 'Talk to an agent', ar: 'كلم وكيل' },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const l = (key: keyof typeof copy) => copy[key][locale];

  return (
    <>
      <section className="hero">
        <img src="/img/tower.jpg" alt="" />
        <div className="wrap hero-inner">
          <p className="label">{l('label')}</p>
          <h1>
            {l('h1a')} <em>{l('h1b')}</em>
          </h1>
          <p className="lead">{l('lead')}</p>
          <form className="search" action={`/${locale}/listings`}>
            <div className="field">
              <label htmlFor="area">{l('searchArea')}</label>
              <select id="area" name="area">
                {areas.map((area) => (
                  <option key={area.name.en}>{area.name[locale]}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="type">{l('searchType')}</label>
              <select id="type" name="type">
                <option>{locale === 'ar' ? 'شقة' : 'Apartment'}</option>
                <option>{locale === 'ar' ? 'تاون هاوس' : 'Townhouse'}</option>
                <option>{locale === 'ar' ? 'مكتب' : 'Office'}</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="budget">{l('searchBudget')}</label>
              <select id="budget" name="budget">
                <option>{locale === 'ar' ? 'حتى ٧ مليون' : 'Up to 7m'}</option>
                <option>{locale === 'ar' ? '٧ - ١٢ مليون' : '7m - 12m'}</option>
                <option>{locale === 'ar' ? 'أكتر من ١٢ مليون' : 'Over 12m'}</option>
              </select>
            </div>
            <button className="btn btn--ochre" type="submit">{l('searchCta')}</button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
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
          <div className="head">
            <div>
              <p className="label">{locale === 'ar' ? 'الوحدات' : 'Listings'}</p>
              <h2>{l('featured')}</h2>
              <p>{l('featuredLead')}</p>
            </div>
            <Link className="btn btn--line" href={`/${locale}/listings`}>{l('allListings')}</Link>
          </div>
          <div className="grid">
            {listings.slice(0, 3).map((listing) => (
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
                    <span><b>{listing.beds || '—'}</b> {locale === 'ar' ? 'غرف' : 'beds'}</span>
                    <span><b>{listing.baths}</b> {locale === 'ar' ? 'حمام' : 'baths'}</span>
                    <span><b>{listing.size}</b></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">{l('processLabel')}</p>
              <h2>{l('processTitle')}</h2>
            </div>
          </div>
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

      <section className="section section--sand">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">{l('areasLabel')}</p>
              <h2>{l('areasTitle')}</h2>
            </div>
            <Link className="btn btn--line" href={`/${locale}/areas`}>{locale === 'ar' ? 'كل المناطق' : 'All areas'}</Link>
          </div>
          <table className="areas">
            <thead>
              <tr>
                <th>{l('areaCol')}</th>
                <th>{l('priceCol')}</th>
                <th>{l('whatCol')}</th>
              </tr>
            </thead>
            <tbody>
              {areas.map((area) => (
                <tr key={area.name.en}>
                  <td><strong>{area.name[locale]}</strong></td>
                  <td dir="ltr">{area.price[locale]}</td>
                  <td className="muted">{area.line[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">{l('quotesLabel')}</p>
              <h2>{l('quotesTitle')}</h2>
            </div>
          </div>
          <div className="quotes">
            {reviews.map((review) => (
              <blockquote key={review.name}>
                <p>{review.quote[locale]}</p>
                <footer>{review.name} · {review.detail[locale]}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>{l('ctaTitle')}</h2>
              <p>{l('ctaLead')}</p>
            </div>
            <Link className="btn btn--ochre" href={`/${locale}/contact`}>{l('cta')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
