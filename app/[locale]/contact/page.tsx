import type { Locale } from '@/lib/i18n';
import { EnquiryForm } from '@/components/EnquiryForm';

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = (await params) as { locale: Locale };
  const ar = locale === 'ar';
  return (
    <section className="section">
      <div className="wrap detail-top">
        <div>
          <p className="label">{ar ? 'تواصل' : 'Contact'}</p>
          <h2 style={{ fontSize: 'clamp(1.9rem, 4vw, 2.8rem)', marginBlock: '0.5rem 0.9rem' }}>
            {ar ? 'مكتب الزمالك، من الأحد للخميس' : 'The Zamalek office, Sunday to Thursday'}
          </h2>
          <p className="muted" style={{ maxWidth: '46ch', marginBottom: '1.4rem' }}>
            {ar
              ? 'لو محتاج رد سريع، واتساب أسرع من الفورم. المعاينات بتتحجز يومين قبلها على الأقل.'
              : 'For a fast answer, WhatsApp is quicker than the form. Viewings are booked at least two days ahead.'}
          </p>
          <dl className="facts">
            <div>
              <dt>{ar ? 'التليفون' : 'Phone'}</dt>
              <dd><a href="tel:+2020000000" dir="ltr">+20 2 0000 0000</a></dd>
            </div>
            <div>
              <dt>{ar ? 'الإيميل' : 'Email'}</dt>
              <dd><a href="mailto:hello@example.com">hello@example.com</a></dd>
            </div>
            <div>
              <dt>{ar ? 'العنوان' : 'Office'}</dt>
              <dd>{ar ? '٢٢ شارع تجريبي، الزمالك (خيالي)' : '22 Sample Street, Zamalek (fictional)'}</dd>
            </div>
            <div>
              <dt>{ar ? 'المواعيد' : 'Hours'}</dt>
              <dd>{ar ? 'الأحد للخميس، ١٠:٠٠ - ١٨:٠٠' : 'Sunday to Thursday, 10:00 - 18:00'}</dd>
            </div>
          </dl>
          <img src="/img/living-modern.jpg" alt="" style={{ borderRadius: 'var(--radius)', aspectRatio: '16 / 9', objectFit: 'cover' }} />
          <p className="small muted" style={{ marginTop: '0.6rem' }}>
            {ar ? 'صورة من مكتبة مفتوحة الترخيص، مش المكتب الفعلي.' : 'Openly licensed stock photo, not the actual office.'}
          </p>
        </div>
        <EnquiryForm locale={locale} />
      </div>
    </section>
  );
}
