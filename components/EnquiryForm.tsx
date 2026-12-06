'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

export function EnquiryForm({ locale, subject }: { locale: Locale; subject?: string }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  return (
    <form
      className="enquiry"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <h3>{ar ? 'اطلب معاينة' : 'Ask for a viewing'}</h3>
      {subject ? <p className="small muted">{subject}</p> : null}
      <div className="field">
        <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
        <input id="name" required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="field">
        <label htmlFor="phone">{ar ? 'الموبايل' : 'Phone'}</label>
        <input id="phone" required inputMode="tel" placeholder="+20 1XX XXX XXXX" dir="ltr" />
      </div>
      <div className="field">
        <label htmlFor="when">{ar ? 'امتى يناسبك' : 'When suits you'}</label>
        <select id="when">
          <option>{ar ? 'الأسبوع ده' : 'This week'}</option>
          <option>{ar ? 'الويكند' : 'The weekend'}</option>
          <option>{ar ? 'الشهر الجاي' : 'Next month'}</option>
          <option>{ar ? 'لسه بتفرج' : 'Just looking'}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="notes">{ar ? 'سؤال أو ملاحظة' : 'Question or note'}</label>
        <textarea id="notes" rows={3} placeholder={ar ? 'عايز أعرف مصاريف العمارة، أو أشوف الروف...' : 'Service charges, the roof, the paperwork...'} />
      </div>
      <button className="btn" type="submit">{ar ? 'ابعت الطلب' : 'Send the request'}</button>
      <p className={`form-ok${sent ? ' show' : ''}`} role="status">
        {ar
          ? 'وصل الطلب. الوكيل بيكلمك في نفس اليوم. (نموذج تجريبي، مفيش بيانات اتبعتت.)'
          : 'Request received. The agent calls the same day. (Sample form: nothing was sent.)'}
      </p>
      <p className="small muted">
        {ar ? 'مفيش رسوم على المعاينة، ولا التزام.' : 'No fee for a viewing, and no obligation.'}
      </p>
    </form>
  );
}
