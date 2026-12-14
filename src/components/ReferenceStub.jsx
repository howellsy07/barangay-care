import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';
import logo from './barangaycare-logo.png';

function formatTimestamp(timestamp, lang) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return timestamp;
  return new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export default function ReferenceStub({
  referenceId,
  residentName,
  purok,
  status,
  timestamp,
}) {
  const { lang, t } = useLanguage();
  const { selectedBarangay } = useRole();

  return (
    <article aria-hidden="true" className="print-reference-stub">
      <header className="border-b-2 border-[#0F2942] pb-4 text-center">
        <img alt="BarangayCare Logo" className="mx-auto h-12 w-12 object-contain" src={logo} />
        <p className="text-sm font-bold uppercase tracking-wide">{t('print.republic')}</p>
        <p className="mt-1 text-sm font-semibold">{t('print.city')}</p>
        <p className="mt-1 text-sm">{selectedBarangay}</p>
        <h1 className="mt-5 text-xl font-bold uppercase tracking-wide text-[#0F2942]">
          {t('print.title')}
        </h1>
      </header>
      <dl className="mt-5 grid grid-cols-[minmax(0,1fr)_2fr] gap-x-4 gap-y-3 text-sm">
        <dt className="font-semibold">{t('print.referenceId')}</dt>
        <dd className="font-bold">{referenceId}</dd>
        <dt className="font-semibold">{t('print.residentName')}</dt>
        <dd>{residentName}</dd>
        <dt className="font-semibold">{t('print.purok')}</dt>
        <dd>{purok}</dd>
        <dt className="font-semibold">{t('print.status')}</dt>
        <dd>{status}</dd>
        <dt className="font-semibold">{t('print.timestamp')}</dt>
        <dd>{formatTimestamp(timestamp, lang)}</dd>
      </dl>
      <p className="mt-7 border-y-2 border-[#D97706] py-3 text-center text-sm font-bold tracking-wide">
        OFFICIAL CITIZEN'S CHARTER SLIP — FEE: FREE / WALANG BAYAD
      </p>
      <p className="mt-4 text-xs text-slate-700">{t('print.keepForReference')}</p>
    </article>
  );
}
