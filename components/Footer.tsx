import Link from 'next/link';
import type { Locale } from '@/lib/i18n';

const copy = {
  blurb: {
    en: 'A nine-person agency in Cairo. We value from completed sales, check the paperwork before the deposit, and put one agent on your file.',
    ar: 'وكالة من ٩ أفراد في القاهرة. بنقيّم من مبيعات مكتملة، ونراجع الورق قبل العربون، ووكيل واحد على ملفك.',
  },
  browse: { en: 'Browse', ar: 'اتفرج' },
  listings: { en: 'Listings', ar: 'الوحدات' },
  areas: { en: 'Areas', ar: 'المناطق' },
  services: { en: 'Services', ar: 'الخدمات' },
  about: { en: 'How we work', ar: 'طريقة شغلنا' },
  agency: { en: 'Agency', ar: 'الوكالة' },
  contact: { en: 'Contact', ar: 'تواصل' },
  credits: { en: 'Credits', ar: 'التراخيص' },
  office: { en: 'Office', ar: 'المكتب' },
  address: { en: '22 Sample Street, Zamalek, Cairo (fictional)', ar: '٢٢ شارع تجريبي، الزمالك، القاهرة (خيالي)' },
  hours: { en: 'Sunday to Thursday, 10:00 - 18:00', ar: 'الأحد للخميس، ١٠:٠٠ - ١٨:٠٠' },
  note: {
    en: 'Sample template: the agency, its listings, prices and reviews are fictional. Photographs are openly licensed stock.',
    ar: 'قالب تجريبي: الوكالة والوحدات والأسعار والمراجعات خيالية. الصور من مكتبة مفتوحة الترخيص.',
  },
};

export function Footer({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="brand" style={{ marginBottom: '0.7rem' }}>
              <span className="mark">M</span> Manzil
            </div>
            <p>{l('blurb')}</p>
          </div>
          <div>
            <h4>{l('browse')}</h4>
            <ul>
              <li><Link href={`/${locale}/listings`}>{l('listings')}</Link></li>
              <li><Link href={`/${locale}/areas`}>{l('areas')}</Link></li>
              <li><Link href={`/${locale}/services`}>{l('services')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{l('agency')}</h4>
            <ul>
              <li><Link href={`/${locale}/about`}>{l('about')}</Link></li>
              <li><Link href={`/${locale}/contact`}>{l('contact')}</Link></li>
              <li><Link href={`/${locale}/credits`}>{l('credits')}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{l('office')}</h4>
            <ul>
              <li><a href="tel:+2020000000" dir="ltr">+20 2 0000 0000</a></li>
              <li><a href="mailto:hello@example.com">hello@example.com</a></li>
              <li>{l('address')}</li>
              <li>{l('hours')}</li>
            </ul>
          </div>
        </div>
        <div className="sample-note">{l('note')}</div>
        <div className="foot-bottom">
          <span>© 2026 Manzil</span>
          <span>{locale === 'ar' ? 'قالب من صنع أحمد حسين' : 'Template by Ahmed Hussien'}</span>
        </div>
      </div>
    </footer>
  );
}
