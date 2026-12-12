import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';

const metrics = [
  {
    labelKey: 'dashboard.pendingAssistance',
    value: '14',
    detailKey: 'dashboard.assistanceDetail',
    icon: 'assistance',
    tone: 'teal',
  },
  {
    labelKey: 'dashboard.openBlotter',
    value: '6',
    detailKey: 'dashboard.blotterDetail',
    detailValues: { count: 2 },
    icon: 'incident',
    tone: 'amber',
  },
  {
    labelKey: 'dashboard.activeProtection',
    value: '4',
    detailKey: 'dashboard.protectionDetail',
    icon: 'protection',
    tone: 'violet',
  },
  {
    labelKey: 'dashboard.registeredResidents',
    value: '3,420',
    detailKey: 'dashboard.residentDetail',
    icon: 'residents',
    tone: 'blue',
  },
];

const activities = [
  {
    reference: 'BC-2026-0418',
    categoryKey: 'category.assistance',
    resident: 'Maria Clara Santos',
    purok: 'Purok 3',
    status: 'Pending',
    date: 'Dec 2, 2026',
  },
  {
    reference: 'IR-2026-0182',
    categoryKey: 'category.incident',
    resident: 'Joel Dela Cruz',
    purok: 'Purok 4',
    status: 'Under Mediation',
    date: 'Dec 2, 2026',
  },
  {
    reference: 'PR-2026-0037',
    categoryKey: 'category.protection',
    resident: 'Ana Marie Reyes',
    purok: 'Purok 1',
    status: 'Confidential',
    date: 'Dec 1, 2026',
  },
  {
    reference: 'BC-2026-0416',
    categoryKey: 'category.assistance',
    resident: 'Rogelio Mendoza',
    purok: 'Purok 6',
    status: 'Resolved',
    date: 'Dec 1, 2026',
  },
  {
    reference: 'IR-2026-0180',
    categoryKey: 'category.incident',
    resident: 'Maricel Bautista',
    purok: 'Purok 3',
    status: 'Pending',
    date: 'Nov 30, 2026',
  },
  {
    reference: 'PR-2026-0035',
    categoryKey: 'category.protection',
    resident: 'Eduardo Villanueva',
    purok: 'Purok 5',
    status: 'Confidential',
    date: 'Nov 29, 2026',
  },
];

const followUps = [
  {
    time: '10:30 AM',
    titleKey: 'dashboard.luponMediation',
    detail: 'IR-2026-0182 · Purok 4',
    tone: 'amber',
  },
  {
    time: '1:00 PM',
    titleKey: 'dashboard.medicalAid',
    detail: 'BC-2026-0418 · Purok 2',
    tone: 'teal',
  },
  {
    time: '3:00 PM',
    titleKey: 'dashboard.luponMediation',
    detail: 'IR-2026-0176 · Purok 1',
    tone: 'amber',
  },
];

const quickActions = [
  { labelKey: 'dashboard.logIncident', icon: 'incident' },
  { labelKey: 'dashboard.newAssistance', icon: 'assistance' },
  { labelKey: 'dashboard.protectionReferral', icon: 'protection' },
];

const toneStyles = {
  teal: 'bg-teal-50 text-teal-700 ring-teal-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  violet: 'bg-violet-50 text-violet-700 ring-violet-100',
  blue: 'bg-blue-50 text-blue-700 ring-blue-100',
};

const statusStyles = {
  Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  'Under Mediation': 'bg-blue-50 text-blue-700 ring-blue-200',
  Confidential: 'bg-violet-50 text-violet-700 ring-violet-200',
  Resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

const statusTranslationKeys = {
  Pending: 'status.pending',
  'Under Mediation': 'status.underMediation',
  Confidential: 'status.confidential',
  Resolved: 'status.resolved',
};

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    assistance: (
      <>
        <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
        <path d="M12 8v6m-3-3h6" />
      </>
    ),
    incident: (
      <>
        <path d="m10.3 3.9-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.1l-8-14a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4m0 4h.01" />
      </>
    ),
    protection: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    residents: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
      </>
    ),
    arrow: (
      <>
        <path d="M7 17 17 7M7 7h10v10" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function StatusBadge({ status, t }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {t(statusTranslationKeys[status])}
    </span>
  );
}

export default function DashboardOverview() {
  const { lang, t } = useLanguage();
  const { role, currentUser } = useRole();
  const [notice, setNotice] = useState('');
  const visibleActivities =
    role === 'resident'
      ? activities.filter((activity) => activity.resident === currentUser.name)
      : activities;
  const residentMetrics = [
    {
      labelKey: 'role.mySubmittedReports',
      value: String(visibleActivities.length),
      detailKey: 'role.myReportsDetail',
      icon: 'incident',
      tone: 'teal',
    },
    {
      labelKey: 'role.awaitingFollowUp',
      value: String(visibleActivities.filter((activity) => activity.status === 'Pending').length),
      detailKey: 'role.awaitingFollowUpDetail',
      icon: 'assistance',
      tone: 'amber',
    },
  ];
  const visibleMetrics = role === 'resident' ? residentMetrics : metrics;
  const visibleQuickActions =
    role === 'resident'
      ? quickActions.filter((action) => action.labelKey !== 'dashboard.protectionReferral')
      : quickActions;

  function handleQuickAction(actionKey) {
    setNotice(actionKey);
  }

  return (
    <section className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-teal-700">{t('title.brandline')}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            {t(role === 'resident' ? 'role.myPortal' : 'title.dashboard')}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t(role === 'resident' ? 'role.myPortalIntro' : 'dashboard.intro')}
          </p>
        </div>
        <p className="text-xs font-medium text-slate-500">
          {new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
            dateStyle: 'full',
          }).format(new Date())}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visibleMetrics.map((metric) => (
          <article
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            key={metric.labelKey}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="max-w-[190px] text-sm font-medium leading-5 text-slate-600">
                {t(metric.labelKey)}
              </p>
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ${toneStyles[metric.tone]}`}
              >
                <Icon name={metric.icon} />
              </span>
            </div>
            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{metric.value}</p>
            <p className="mt-1 text-xs text-slate-500">
              {t(metric.detailKey, metric.detailValues)}
            </p>
          </article>
        ))}
      </div>

      <section aria-labelledby="quick-actions-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="quick-actions-heading" className="text-sm font-semibold text-slate-900">
            {t('dashboard.quickActions')}
          </h2>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          {visibleQuickActions.map((action) => (
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
              key={action.labelKey}
              onClick={() => handleQuickAction(action.labelKey)}
              type="button"
            >
              <Icon name={action.icon} className="h-[18px] w-[18px]" />
              {t(action.labelKey)}
            </button>
          ))}
        </div>
        {notice && (
          <div
            aria-live="polite"
            className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800"
            role="status"
          >
            <span>{t('dashboard.actionNotice', { action: t(notice) })}</span>
            <button
              aria-label={t('common.dismiss')}
              className="shrink-0 rounded px-2 py-1 font-medium hover:bg-teal-100"
              onClick={() => setNotice('')}
              type="button"
            >
              {t('common.dismiss')}
            </button>
          </div>
        )}
      </section>

      <div
        className={`grid items-start gap-6 ${
          role === 'resident' ? '' : 'xl:grid-cols-[minmax(0,1fr)_320px]'
        }`}
      >
        <section
          aria-labelledby="recent-activity-heading"
          className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 id="recent-activity-heading" className="text-base font-semibold text-slate-900">
                {t(role === 'resident' ? 'role.mySubmittedReports' : 'dashboard.recentActivity')}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {t(role === 'resident' ? 'role.myReportsDetail' : 'dashboard.latestRecords')}
              </p>
            </div>
            <span className="hidden rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 sm:inline-flex">
              {t(
                lang === 'en' && visibleActivities.length === 1
                  ? 'dashboard.recordCountSingle'
                  : 'dashboard.recordCount',
                { count: visibleActivities.length },
              )}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] divide-y divide-slate-100 text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  {[
                    'dashboard.referenceId',
                    'dashboard.category',
                    'dashboard.residentComplainant',
                    'dashboard.purok',
                    'dashboard.status',
                    'dashboard.dateLogged',
                  ].map(
                    (heading) => (
                      <th
                        className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 first:pl-5 last:pr-5"
                        key={heading}
                        scope="col"
                      >
                        {t(heading)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleActivities.map((activity) => (
                  <tr className="transition hover:bg-slate-50/70" key={activity.reference}>
                    <td className="whitespace-nowrap px-4 py-3.5 pl-5 text-xs font-semibold text-navy-700">
                      {activity.reference}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600">
                      {t(activity.categoryKey)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-slate-800">
                      {activity.resident}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-600">
                      {activity.purok}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <StatusBadge status={activity.status} t={t} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 pr-5 text-xs text-slate-500">
                      {activity.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
            {t('dashboard.sampleRecords')}
          </div>
        </section>

        {role !== 'resident' && (
          <aside
            aria-labelledby="follow-ups-heading"
            className="rounded-xl border border-slate-200 bg-white shadow-sm"
          >
          <div className="border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                <Icon name="clock" className="h-4 w-4" />
              </span>
              <div>
                <h2 id="follow-ups-heading" className="text-sm font-semibold text-slate-900">
                  {t('dashboard.priorityFollowUps')}
                </h2>
                <p className="text-xs text-slate-500">{t('dashboard.scheduledReminders')}</p>
              </div>
            </div>
          </div>
          <ol className="divide-y divide-slate-100 px-5">
            {followUps.map((followUp) => (
              <li className="flex gap-3 py-4" key={`${followUp.time}-${followUp.title}`}>
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    followUp.tone === 'amber' ? 'bg-amber-500' : 'bg-teal-500'
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">{followUp.time}</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{t(followUp.titleKey)}</p>
                  <p className="mt-1 text-xs text-slate-500">{followUp.detail}</p>
                </div>
                <Icon name="arrow" className="ml-auto mt-1 h-4 w-4 shrink-0 text-slate-300" />
              </li>
            ))}
          </ol>
          <div className="border-t border-slate-100 px-5 py-3">
            <p className="text-[11px] leading-5 text-slate-500">
              {t('dashboard.privacyNote')}
            </p>
          </div>
          </aside>
        )}
      </div>
    </section>
  );
}
