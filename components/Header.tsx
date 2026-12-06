import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { LocaleSwitch } from './LocaleSwitch';
import { ThemeToggle } from './ThemeToggle';

const copy = {
  listings: { en: 'Listings', ar: 'الوحدات' },
  sell: { en: 'Selling', ar: 'البيع' },
  areas: { en: 'Areas', ar: 'المناطق' },
  about: { en: 'How we work', ar: 'طريقة شغلنا' },
  talk: { en: 'Talk to an agent', ar: 'كلم وكيل' },
  dark: { en: 'Dark', ar: 'ليلي' },
  light: { en: 'Light', ar: 'نهاري' },
  other: { en: 'ع', ar: 'EN' },
};

export function Header({ locale }: { locale: Locale }) {
  const l = (key: keyof typeof copy) => copy[key][locale];
  return (
    <header className="top">
      <div className="wrap top-inner">
        <Link className="brand" href={`/${locale}`}>
          <span className="mark">M</span> Manzil
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href={`/${locale}/listings`}>{l('listings')}</Link>
          <Link href={`/${locale}/services`}>{l('sell')}</Link>
          <Link href={`/${locale}/areas`}>{l('areas')}</Link>
          <Link href={`/${locale}/about`}>{l('about')}</Link>
        </nav>
        <div className="tools">
          <LocaleSwitch locale={locale} label={l('other')} />
          <ThemeToggle dark={l('dark')} light={l('light')} />
          <Link className="btn" href={`/${locale}/contact`}>
            {l('talk')}
          </Link>
        </div>
      </div>
    </header>
  );
}
