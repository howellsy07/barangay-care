import { Clock, Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';

export default function PageHeader({
  icon: ModuleIcon,
  title,
  subtitle,
  meta,
  actionLabel,
  onAction,
  actionRef,
}) {
  const { t } = useLanguage();
  const { selectedBarangay } = useRole();

  return (
    <header className="flex flex-col justify-between gap-4 rounded-md border border-slate-300 border-l-4 border-l-[#D97706] bg-white p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#0F2942] text-white">
          <ModuleIcon aria-hidden="true" className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#0F2942] sm:text-2xl">
              {title}
            </h1>
            <span
              aria-label={t('tenant.currentBarangay')}
              className="max-w-full truncate rounded-sm border border-slate-300 bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-900"
              title={selectedBarangay}
            >
              {selectedBarangay}
            </span>
          </div>
          <p className="mt-1 text-sm leading-5 text-slate-700">{subtitle}</p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 sm:justify-end">
        {meta && <span className="text-xs font-medium text-slate-700">{meta}</span>}
        {actionLabel && (
          <button
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#0F2942] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#173A59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
            onClick={onAction}
            ref={actionRef}
            type="button"
          >
            <Plus aria-hidden="true" className="h-[18px] w-[18px]" />
            {actionLabel}
          </button>
        )}
      </div>
    </header>
  );
}

export function CitizenServiceBanner({ title, description, timeframe }) {
  const { t } = useLanguage();

  return (
    <aside
      aria-label={title}
      className="flex flex-col gap-3 rounded-md border border-slate-300 border-l-4 border-l-[#D97706] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
      role="note"
    >
      <div className="flex min-w-0 items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0F2942] text-white">
          <Clock aria-hidden="true" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-bold text-slate-900">{title}</p>
          <p className="mt-0.5 text-sm text-slate-700">{description}</p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2 pl-12 sm:pl-0">
        <span className="rounded-sm border border-slate-300 bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-900">
          {t(timeframe)}
        </span>
        <span className="rounded-sm border border-[#D97706] bg-amber-100 px-2.5 py-1.5 text-xs font-bold text-amber-950">
          {t('dashboard.feeFree')}
        </span>
      </div>
    </aside>
  );
}
