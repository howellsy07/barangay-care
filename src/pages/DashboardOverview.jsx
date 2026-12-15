import { LayoutDashboard } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';
import { useData } from '../context/DataContext';
import PageHeader from '../components/PageHeader';

const followUps = [
  {
    time: '10:30 AM',
    titleKey: 'dashboard.luponMediation',
    detail: 'IR-2026-0182 · Purok 4',
    tone: 'amber',
    page: 'incidents',
  },
  {
    time: '1:00 PM',
    titleKey: 'dashboard.medicalAid',
    detail: 'BC-2026-0418 · Purok 2',
    tone: 'teal',
    page: 'assistance',
  },
  {
    time: '3:00 PM',
    titleKey: 'dashboard.luponMediation',
    detail: 'IR-2026-0176 · Purok 1',
    tone: 'amber',
    page: 'incidents',
  },
];

const citizenServices = [
  {
    labelKey: 'dashboard.serviceAssistance',
    descriptionKey: 'dashboard.serviceAssistanceDescription',
    timeframeKey: 'dashboard.serviceAssistanceTime',
    icon: 'assistance',
    page: 'assistance',
  },
  {
    labelKey: 'dashboard.serviceIncident',
    descriptionKey: 'dashboard.serviceIncidentDescription',
    timeframeKey: 'dashboard.serviceIncidentTime',
    icon: 'incident',
    page: 'incidents',
  },
  {
    labelKey: 'dashboard.serviceProtection',
    descriptionKey: 'dashboard.serviceProtectionDescription',
    timeframeKey: 'dashboard.serviceProtectionTime',
    icon: 'protection',
    page: 'protection',
  },
];

const toneStyles = {
  teal: 'bg-[#0F2942] text-white',
  amber: 'bg-[#0F2942] text-white',
  violet: 'bg-[#0F2942] text-white',
  blue: 'bg-[#0F2942] text-white',
};

const statusStyles = {
  Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  Verified: 'bg-blue-50 text-blue-700 ring-blue-200',
  Approved: 'bg-teal-50 text-teal-700 ring-teal-200',
  Released: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Declined: 'bg-rose-50 text-rose-700 ring-rose-200',
  Logged: 'bg-slate-100 text-slate-700 ring-slate-200',
  'Under Mediation': 'bg-blue-50 text-blue-700 ring-blue-200',
  Confidential: 'bg-violet-50 text-violet-700 ring-violet-200',
  Resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
};

const statusTranslationKeys = {
  Pending: 'status.pending',
  Verified: 'assistance.statusVerified',
  Approved: 'assistance.statusApproved',
  Released: 'assistance.statusReleased',
  Declined: 'assistance.statusDeclined',
  Logged: 'status.logged',
  'Under Mediation': 'status.underMediation',
  Confidential: 'status.confidential',
  Resolved: 'status.resolved',
};

function mapIncidentStatus(status) {
  if (status === 'Logged') return 'Logged';
  if (status === 'Lupon Mediation' || status === 'Pangkat Conciliation') {
    return 'Under Mediation';
  }
  return 'Resolved';
}

function formatActivityDate(value, lang) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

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

export default function DashboardOverview({ onNavigate }) {
  const { lang, t } = useLanguage();
  const { role, currentUser, canAccess } = useRole();
  const { incidents, assistanceRequests, protectionCases, residents } = useData();
  const allActivities = [
    ...(canAccess('assistance') ? assistanceRequests : []).map((request) => ({
      reference: request.id,
      categoryKey: 'category.assistance',
      page: 'assistance',
      resident: request.resident,
      purok: request.purok,
      status: request.status,
      dateValue: request.date,
      sortValue: request.createdAt || request.date,
    })),
    ...(canAccess('incidents') ? incidents : []).map((incident) => ({
      reference: incident.id,
      categoryKey: 'category.incident',
      page: 'incidents',
      resident: incident.complainant,
      purok: incident.purok,
      status: mapIncidentStatus(incident.status),
      dateValue: incident.dateFiled,
      sortValue: incident.createdAt || incident.dateFiled,
    })),
    ...(canAccess('protection') ? protectionCases : []).map((caseRecord) => ({
      reference: caseRecord.id,
      categoryKey: 'category.protection',
      resident:
        role === 'staff' &&
        (caseRecord.isSensitive || ['VAWC', 'BCPC'].includes(caseRecord.category))
          ? caseRecord.maskedName
          : caseRecord.clientName,
      purok: caseRecord.purok,
      status: 'Confidential',
      dateValue: caseRecord.date,
      sortValue: caseRecord.createdAt || caseRecord.date,
    })),
  ];
  const matchingActivities = allActivities
    .filter(
      (activity) =>
        role !== 'resident' ||
        (activity.categoryKey !== 'category.protection' &&
          activity.resident === currentUser.name),
    )
    .sort((first, second) => new Date(second.sortValue) - new Date(first.sortValue));
  const visibleActivities = matchingActivities.slice(0, 6);
  const openIncidents = incidents.filter(
    (incident) => !['Settled', 'CFA Issued'].includes(incident.status),
  );
  const activeProtectionCases = protectionCases.filter(
    (caseRecord) => caseRecord.status !== 'Closed',
  );
  const residentMetrics = [
    {
      labelKey: 'role.mySubmittedReports',
      value: String(matchingActivities.length),
      detailKey: 'role.myReportsDetail',
      icon: 'incident',
      tone: 'teal',
    },
    {
      labelKey: 'role.awaitingFollowUp',
      value: String(matchingActivities.filter((activity) => activity.status === 'Pending').length),
      detailKey: 'role.awaitingFollowUpDetail',
      icon: 'assistance',
      tone: 'amber',
    },
  ];
  const metrics = [
    {
      labelKey: 'dashboard.pendingAssistance',
      value: assistanceRequests.filter((request) => request.status === 'Pending').length,
      detailKey: 'dashboard.assistanceDetail',
      icon: 'assistance',
      tone: 'teal',
      page: 'assistance',
    },
    {
      labelKey: 'dashboard.openBlotter',
      value: openIncidents.length,
      detailKey: 'dashboard.blotterDetail',
      detailValues: {
        count: incidents.filter((incident) =>
          ['Lupon Mediation', 'Pangkat Conciliation'].includes(incident.status),
        ).length,
      },
      icon: 'incident',
      tone: 'amber',
      page: 'incidents',
    },
    {
      labelKey: 'dashboard.activeProtection',
      value: activeProtectionCases.length,
      detailKey: 'dashboard.protectionDetail',
      icon: 'protection',
      tone: 'violet',
      page: 'protection',
    },
    {
      labelKey: 'dashboard.registeredResidents',
      value: residents.length.toLocaleString(),
      detailKey: 'dashboard.residentDetail',
      icon: 'residents',
      tone: 'blue',
      page: 'residents',
    },
  ];
  const visibleMetrics =
    role === 'resident'
      ? residentMetrics
      : metrics.filter((metric) => canAccess(metric.page));
  const visibleServices = citizenServices.filter((service) => canAccess(service.page));
  const visibleFollowUps = followUps.filter((followUp) => canAccess(followUp.page));

  return (
    <section className="mx-auto max-w-[1440px] space-y-6">
      <PageHeader
        icon={LayoutDashboard}
        meta={new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
          dateStyle: 'full',
        }).format(new Date())}
        subtitle={t(role === 'resident' ? 'role.myPortalIntro' : 'dashboard.intro')}
        title={t(role === 'resident' ? 'role.myPortal' : 'title.dashboard')}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visibleMetrics.map((metric) => (
          <article
            className="bc-card flex items-start gap-4 p-5"
            key={metric.labelKey}
          >
            <div className="min-w-0 flex-1">
              <p className="max-w-[190px] text-sm font-bold leading-5 text-slate-900">
                {t(metric.labelKey)}
              </p>
              <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{metric.value}</p>
              <p className="mt-1 text-xs text-slate-700">
                {t(metric.detailKey, metric.detailValues)}
              </p>
            </div>
          </article>
        ))}
      </div>

      <section aria-labelledby="citizen-services-heading">
        <div className="mb-3 flex items-center justify-between">
          <h2 id="citizen-services-heading" className="text-lg font-bold text-slate-900">
            {t('dashboard.servicesTitle')}
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {visibleServices.map((service) => (
            <button
              className="group flex min-h-48 w-full flex-col items-start rounded-md border border-slate-300 bg-white p-5 text-left transition hover:border-[#0F2942] hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              key={service.page}
              onClick={() => onNavigate(service.page)}
              type="button"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#0F2942] text-white">
                <Icon name={service.icon} className="h-5 w-5" />
              </span>
              <span className="mt-4 text-base font-bold text-slate-900">
                {t(service.labelKey)}
              </span>
              <span className="mt-1 text-sm leading-5 text-slate-700">
                {t(service.descriptionKey)}
              </span>
              <span className="mt-auto flex w-full flex-wrap items-center justify-between gap-2 pt-4 text-xs font-semibold text-slate-800">
                <span>{t(service.timeframeKey)}</span>
                {role === 'resident' && (
                  <span className="rounded-sm border border-slate-400 bg-slate-100 px-2 py-1 text-slate-900">
                    {t('dashboard.feeFree')}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </section>

      <div
        className={`grid items-start gap-6 ${
          role === 'resident' ? '' : 'xl:grid-cols-[minmax(0,1fr)_320px]'
        }`}
      >
        <section
          aria-labelledby="recent-activity-heading"
          className="bc-card min-w-0 overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-slate-300 px-5 py-4">
            <div>
              <h2 id="recent-activity-heading" className="text-base font-bold text-slate-900">
                {t(role === 'resident' ? 'role.mySubmittedReports' : 'dashboard.recentActivity')}
              </h2>
              <p className="mt-1 text-xs text-slate-700">
                {t(role === 'resident' ? 'role.myReportsDetail' : 'dashboard.latestRecords')}
              </p>
            </div>
            <span className="hidden rounded-sm border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800 sm:inline-flex">
              {t(
                lang === 'en' && visibleActivities.length === 1
                  ? 'dashboard.recordCountSingle'
                  : 'dashboard.recordCount',
                { count: visibleActivities.length },
              )}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="bc-table min-w-[760px]">
              <thead>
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
                        className="whitespace-nowrap px-4 py-3 text-[11px] font-bold uppercase tracking-wide text-slate-800 first:pl-5 last:pr-5"
                        key={heading}
                        scope="col"
                      >
                        {t(heading)}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {visibleActivities.map((activity) => (
                  <tr className="transition hover:bg-slate-100" key={activity.reference}>
                    <td className="whitespace-nowrap px-4 py-3.5 pl-5 text-xs font-bold text-[#0F2942]">
                      {activity.reference}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-800">
                      {t(activity.categoryKey)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-slate-800">
                      {activity.resident}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 text-xs text-slate-800">
                      {activity.purok}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5">
                      <StatusBadge status={activity.status} t={t} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 pr-5 text-xs text-slate-700">
                      {formatActivityDate(activity.dateValue, lang)}
                    </td>
                  </tr>
                ))}
                {visibleActivities.length === 0 && (
                  <tr>
                    <td className="px-5 py-8 text-center text-sm text-slate-700" colSpan={6}>
                      {t('dashboard.noRecords')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-300 px-5 py-3 text-xs text-slate-700">
            {t('dashboard.liveRecords')}
          </div>
        </section>

        {role !== 'resident' && visibleFollowUps.length > 0 && (
          <aside
            aria-labelledby="follow-ups-heading"
            className="bc-card"
          >
          <div className="border-b border-slate-300 px-5 py-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#0F2942] text-white">
                <Icon name="clock" className="h-4 w-4" />
              </span>
              <div>
                <h2 id="follow-ups-heading" className="text-base font-bold text-slate-900">
                  {t('dashboard.priorityFollowUps')}
                </h2>
                <p className="text-xs text-slate-700">{t('dashboard.scheduledReminders')}</p>
              </div>
            </div>
          </div>
          <ol className="divide-y divide-slate-300 px-5">
            {visibleFollowUps.map((followUp) => (
              <li className="flex gap-3 py-4" key={`${followUp.time}-${followUp.title}`}>
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0F2942]"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-700">{followUp.time}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{t(followUp.titleKey)}</p>
                  <p className="mt-1 text-xs text-slate-700">{followUp.detail}</p>
                </div>
                <Icon name="arrow" className="ml-auto mt-1 h-4 w-4 shrink-0 text-slate-600" />
              </li>
            ))}
          </ol>
          <div className="border-t border-slate-300 px-5 py-3">
            <p className="text-[11px] leading-5 text-slate-700">
              {t('dashboard.privacyNote')}
            </p>
          </div>
          </aside>
        )}
      </div>
      <section aria-labelledby="charter-heading" className="bc-card p-5">
        <h2 id="charter-heading" className="text-base font-bold text-slate-900">
          {t('dashboard.charterTitle')}
        </h2>
        <p className="mt-1 text-sm text-slate-700">{t('dashboard.charterIntro')}</p>
        <dl className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            'dashboard.timeVawc',
            'dashboard.timeBlotter',
            'dashboard.timeAssistanceVerification',
          ].map((key) => (
            <div className="rounded-md border border-slate-300 bg-white p-4" key={key}>
              <dt className="text-sm font-semibold leading-5 text-slate-900">{t(key)}</dt>
            </div>
          ))}
        </dl>
      </section>
    </section>
  );
}
