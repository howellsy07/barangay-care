import { SearchX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function EmptyState({ onClear }) {
  const { t } = useLanguage();

  return (
    <div
      aria-live="polite"
      className="mx-4 my-5 flex flex-col items-center rounded-md border border-slate-300 bg-slate-50 px-5 py-9 text-center sm:mx-5"
      role="status"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0F2942] text-white">
        <SearchX aria-hidden="true" className="h-5 w-5" />
      </span>
      <h3 className="mt-3 text-base font-bold text-[#0F2942]">{t('empty.title')}</h3>
      <p className="mt-1 max-w-md text-sm leading-5 text-slate-700">
        {t('empty.description')}
      </p>
      <button
        className="mt-4 inline-flex min-h-10 items-center justify-center rounded-md bg-[#0F2942] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#173A59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
        onClick={onClear}
        type="button"
      >
        {t('empty.clearFilters')}
      </button>
    </div>
  );
}
