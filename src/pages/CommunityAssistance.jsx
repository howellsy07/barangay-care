import { Fragment, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';

const categories = [
  { value: 'All', labelKey: 'assistance.categoryAll' },
  { value: 'Medical Assistance', labelKey: 'assistance.categoryMedical' },
  { value: 'Financial Aid', labelKey: 'assistance.categoryFinancial' },
  { value: 'Burial Assistance', labelKey: 'assistance.categoryBurial' },
  { value: 'Certificate of Indigency', labelKey: 'assistance.categoryIndigency' },
];

const statuses = [
  { value: 'All', labelKey: 'assistance.statusAll' },
  { value: 'Pending', labelKey: 'assistance.statusPending' },
  { value: 'Verified', labelKey: 'assistance.statusVerified' },
  { value: 'Approved', labelKey: 'assistance.statusApproved' },
  { value: 'Released', labelKey: 'assistance.statusReleased' },
  { value: 'Declined', labelKey: 'assistance.statusDeclined' },
];

const statusStyles = {
  Pending: 'bg-amber-50 text-amber-800 ring-amber-200',
  Verified: 'bg-blue-50 text-blue-800 ring-blue-200',
  Approved: 'bg-teal-50 text-teal-800 ring-teal-200',
  Released: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  Declined: 'bg-rose-50 text-rose-800 ring-rose-200',
};

const purposeKeys = {
  'Laboratory tests and prescribed medicine': 'assistance.purposeMedicalLabs',
  'Medicine and transport for a follow-up checkup': 'assistance.purposeMedicine',
  'Emergency consultation and prescribed care': 'assistance.purposeMedicalCare',
  'Burial and funeral service expenses': 'assistance.purposeBurial',
  'Hospital support documentation': 'assistance.purposeHospital',
  'Temporary utility and household support': 'assistance.purposeUtilities',
};

const documentKeys = {
  'Valid ID': 'assistance.docValidId',
  'Barangay Indigency': 'assistance.docIndigency',
  'Medical Abstract / Receipt': 'assistance.docMedical',
  'Death Certificate / Funeral Receipt': 'assistance.docDeath',
  'Completed Request Form': 'assistance.docApplication',
};

const remarksKeys = {
  Pending: 'assistance.remarkPending',
  Verified: 'assistance.remarkVerified',
  Approved: 'assistance.remarkApproved',
  Released: 'assistance.remarkReleased',
  Declined: 'assistance.remarkDeclined',
};

const initialRequests = [
  {
    id: 'AST-2026-041',
    category: 'Medical Assistance',
    resident: 'Maria Clara Santos',
    purok: 'Purok 3',
    amount: 5500,
    purpose: 'Laboratory tests and prescribed medicine',
    date: 'Dec 3, 2026',
    status: 'Pending',
    documents: [
      { name: 'Valid ID', received: true },
      { name: 'Barangay Indigency', received: true },
      { name: 'Medical Abstract / Receipt', received: false },
    ],
  },
  {
    id: 'AST-2026-040',
    category: 'Financial Aid',
    resident: 'Maria Clara Santos',
    purok: 'Purok 3',
    amount: 2500,
    purpose: 'Medicine and transport for a follow-up checkup',
    date: 'Nov 28, 2026',
    status: 'Approved',
    documents: [
      { name: 'Valid ID', received: true },
      { name: 'Barangay Indigency', received: true },
      { name: 'Completed Request Form', received: true },
    ],
  },
  {
    id: 'AST-2026-039',
    category: 'Medical Assistance',
    resident: 'Liza Mae Santos',
    purok: 'Purok 1',
    amount: 8000,
    purpose: 'Emergency consultation and prescribed care',
    date: 'Nov 27, 2026',
    status: 'Pending',
    documents: [
      { name: 'Valid ID', received: true },
      { name: 'Barangay Indigency', received: false },
      { name: 'Medical Abstract / Receipt', received: true },
    ],
  },
  {
    id: 'AST-2026-038',
    category: 'Burial Assistance',
    resident: 'Roberto Dela Cruz',
    purok: 'Purok 4',
    amount: 12000,
    purpose: 'Burial and funeral service expenses',
    date: 'Nov 25, 2026',
    status: 'Released',
    documents: [
      { name: 'Valid ID', received: true },
      { name: 'Barangay Indigency', received: true },
      { name: 'Death Certificate / Funeral Receipt', received: true },
    ],
  },
  {
    id: 'AST-2026-037',
    category: 'Certificate of Indigency',
    resident: 'Teresa Bautista',
    purok: 'Purok 6',
    amount: 0,
    purpose: 'Hospital support documentation',
    date: 'Nov 24, 2026',
    status: 'Verified',
    documents: [
      { name: 'Valid ID', received: true },
      { name: 'Completed Request Form', received: true },
    ],
  },
  {
    id: 'AST-2026-036',
    category: 'Financial Aid',
    resident: 'Ernesto Villanueva',
    purok: 'Purok 7',
    amount: 4000,
    purpose: 'Temporary utility and household support',
    date: 'Nov 21, 2026',
    status: 'Declined',
    documents: [
      { name: 'Valid ID', received: true },
      { name: 'Barangay Indigency', received: false },
      { name: 'Completed Request Form', received: true },
    ],
  },
];

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    assistance: (
      <>
        <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
        <path d="M12 8v6m-3-3h6" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    close: <path d="m18 6-12 12M6 6l12 12" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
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
  const statusKey = `assistance.status${status}`;
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {t(statusKey)}
    </span>
  );
}

function getAvailableActions(status) {
  if (status === 'Pending' || status === 'Verified') {
    return [
      { nextStatus: 'Approved', labelKey: 'assistance.actionApprove' },
      { nextStatus: 'Declined', labelKey: 'assistance.actionDecline' },
    ];
  }
  if (status === 'Approved') {
    return [{ nextStatus: 'Released', labelKey: 'assistance.actionRelease' }];
  }
  return [];
}

export default function CommunityAssistance() {
  const { lang, t } = useLanguage();
  const { role, currentUser } = useRole();
  const [requests, setRequests] = useState(initialRequests);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedRequestId, setExpandedRequestId] = useState(null);
  const [showRequestNotice, setShowRequestNotice] = useState(false);

  const roleRequests = useMemo(
    () =>
      role === 'resident'
        ? requests.filter((request) => request.resident === currentUser.name)
        : requests,
    [currentUser.name, requests, role],
  );

  const visibleRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return roleRequests.filter((request) => {
      const matchesCategory =
        categoryFilter === 'All' || request.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || request.status === statusFilter;
      const matchesSearch =
        !query ||
        [request.id, request.resident, request.purok].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesCategory && matchesStatus && matchesSearch;
    });
  }, [categoryFilter, roleRequests, search, statusFilter]);

  const counters =
    role === 'resident'
      ? [
          {
            labelKey: 'assistance.totalRequests',
            value: roleRequests.length,
            tone: 'teal',
            icon: 'assistance',
          },
          {
            labelKey: 'assistance.pendingReview',
            value: roleRequests.filter((request) =>
              ['Pending', 'Verified'].includes(request.status),
            ).length,
            tone: 'amber',
            icon: 'search',
          },
          {
            labelKey: 'assistance.readyForRelease',
            value: roleRequests.filter((request) => request.status === 'Approved').length,
            tone: 'blue',
            icon: 'check',
          },
        ]
      : [
          {
            labelKey: 'assistance.totalRequests',
            value: roleRequests.length,
            tone: 'slate',
            icon: 'assistance',
          },
          {
            labelKey: 'assistance.pendingVerification',
            value: roleRequests.filter((request) => request.status === 'Pending').length,
            tone: 'amber',
            icon: 'search',
          },
          {
            labelKey: 'assistance.approvedForRelease',
            value: roleRequests.filter((request) => request.status === 'Approved').length,
            tone: 'blue',
            icon: 'check',
          },
          {
            labelKey: 'assistance.releasedCompleted',
            value: roleRequests.filter((request) => request.status === 'Released').length,
            tone: 'emerald',
            icon: 'check',
          },
        ];

  function updateStatus(requestId, status) {
    setRequests((currentRequests) =>
      currentRequests.map((request) =>
        request.id === requestId ? { ...request, status } : request,
      ),
    );
  }

  function formatAmount(amount) {
    if (!amount) return null;
    return new Intl.NumberFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function renderActions(request) {
    const availableActions = getAvailableActions(request.status);
    if (role === 'resident' || availableActions.length === 0) return null;

    return (
      <div className="flex flex-wrap gap-1.5">
        {availableActions.map((action) => (
          <button
            className={`rounded-md px-2.5 py-1.5 text-[11px] font-semibold transition focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1 ${
              action.nextStatus === 'Declined'
                ? 'border border-rose-200 bg-white text-rose-700 hover:bg-rose-50'
                : 'bg-navy-700 text-white hover:bg-navy-800'
            }`}
            key={action.nextStatus}
            onClick={() => updateStatus(request.id, action.nextStatus)}
            type="button"
          >
            {t(action.labelKey)}
          </button>
        ))}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-teal-700">{t('title.brandline')}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            {t(role === 'resident' ? 'assistance.residentTitle' : 'assistance.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {t(role === 'resident' ? 'assistance.residentIntro' : 'assistance.intro')}
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">
          {role === 'resident'
            ? t(currentUser.roleLabelKey)
            : `${t('nav.city')} · Purok 1–7`}
        </span>
      </div>

      <div className={`grid gap-3 ${role === 'resident' ? 'sm:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-4'}`}>
        {counters.map((counter) => {
          const iconTone = {
            slate: 'bg-slate-100 text-slate-700',
            amber: 'bg-amber-50 text-amber-700',
            blue: 'bg-blue-50 text-blue-700',
            teal: 'bg-teal-50 text-teal-700',
            emerald: 'bg-emerald-50 text-emerald-700',
          }[counter.tone];
          return (
            <article
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
              key={counter.labelKey}
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{t(counter.labelKey)}</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                  {counter.value}
                </p>
              </div>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconTone}`}>
                <Icon name={counter.icon} />
              </span>
            </article>
          );
        })}
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative min-w-0 flex-1">
              <span className="sr-only">{t('assistance.searchLabel')}</span>
              <Icon
                name="search"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              />
              <input
                className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('assistance.searchPlaceholder')}
                type="search"
                value={search}
              />
            </label>
            <button
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
              onClick={() => setShowRequestNotice((showing) => !showing)}
              type="button"
            >
              <Icon name="assistance" className="h-[18px] w-[18px]" />
              + {t('assistance.requestButton')}
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t('assistance.categoryFilter')}>
            {categories.map((category) => {
              const active = categoryFilter === category.value;
              return (
                <button
                  aria-pressed={active}
                  className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? 'border-navy-700 bg-navy-700 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                  key={category.value}
                  onClick={() => setCategoryFilter(category.value)}
                  type="button"
                >
                  {t(category.labelKey)}
                </button>
              );
            })}
          </div>

          <label className="flex items-center gap-3 text-xs font-medium text-slate-600 sm:max-w-xs">
            <span>{t('assistance.statusFilter')}</span>
            <select
              className="h-10 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              onChange={(event) => setStatusFilter(event.target.value)}
              value={statusFilter}
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {t(status.labelKey)}
                </option>
              ))}
            </select>
          </label>
        </div>

        {showRequestNotice && (
          <div
            aria-live="polite"
            className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800"
            role="status"
          >
            <span>{t('assistance.placeholderNotice')}</span>
            <button
              aria-label={t('assistance.dismissNotice')}
              className="shrink-0 rounded p-1 hover:bg-teal-100"
              onClick={() => setShowRequestNotice(false)}
              type="button"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      <section
        aria-labelledby="assistance-requests-heading"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 id="assistance-requests-heading" className="text-base font-semibold text-slate-900">
              {t(role === 'resident' ? 'assistance.residentTableTitle' : 'assistance.tableTitle')}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {t('assistance.resultCount', {
                shown: visibleRequests.length,
                total: roleRequests.length,
              })}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] divide-y divide-slate-100 text-left">
            <thead className="bg-slate-50/80">
              <tr>
                {[
                  'assistance.requestId',
                  'assistance.assistanceType',
                  'assistance.residentPurok',
                  'assistance.amountPurpose',
                  'assistance.dateSubmitted',
                  'assistance.statusHeader',
                  ...(role === 'resident' ? [] : ['assistance.actionsHeader']),
                  'assistance.detailsTitle',
                ].map((heading) => (
                  <th
                    className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 first:pl-5 last:pr-5"
                    key={heading}
                    scope="col"
                  >
                    {t(heading)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleRequests.map((request) => {
                const isExpanded = expandedRequestId === request.id;
                const detailColumnCount = role === 'resident' ? 7 : 8;
                return (
                  <Fragment key={request.id}>
                    <tr className="align-top transition hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-4 py-4 pl-5 text-xs font-semibold text-navy-700">
                        {request.id}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-800">
                        {t(categories.find((category) => category.value === request.category)?.labelKey)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="text-sm font-medium text-slate-800">{request.resident}</p>
                        <p className="mt-1 text-xs text-slate-500">{request.purok}</p>
                      </td>
                      <td className="max-w-[220px] px-4 py-4">
                        {request.amount > 0 && (
                          <p className="text-sm font-semibold text-slate-800">
                            {formatAmount(request.amount)}
                          </p>
                        )}
                        <p className={`${request.amount > 0 ? 'mt-1' : ''} text-xs leading-5 text-slate-500`}>
                          {t(purposeKeys[request.purpose])}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-600">
                        {request.date}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <StatusBadge status={request.status} t={t} />
                      </td>
                      {role !== 'resident' && (
                        <td className="px-4 py-4">{renderActions(request)}</td>
                      )}
                      <td className="whitespace-nowrap px-4 py-4 pr-5">
                        <button
                          aria-controls={`assistance-details-${request.id}`}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                          onClick={() =>
                            setExpandedRequestId(isExpanded ? null : request.id)
                          }
                          type="button"
                        >
                          {isExpanded ? t('assistance.hideDetails') : t('assistance.viewDetails')}
                          <Icon
                            name="chevron"
                            className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                          />
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr id={`assistance-details-${request.id}`}>
                        <td className="bg-slate-50/70 px-5 py-5" colSpan={detailColumnCount}>
                          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]">
                            <div>
                              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                {t('assistance.detailsTitle')}
                              </h3>
                              <p className="mt-2 text-sm font-medium text-slate-800">
                                {t(categories.find((category) => category.value === request.category)?.labelKey)}
                              </p>
                              <p className="mt-1 text-sm text-slate-600">
                                {t(purposeKeys[request.purpose])}
                              </p>
                              {request.amount > 0 && (
                                <p className="mt-2 text-sm font-semibold text-navy-700">
                                  {formatAmount(request.amount)}
                                </p>
                              )}
                            </div>
                            <div>
                              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                {t('assistance.requiredDocuments')}
                              </h3>
                              <ul className="mt-2 space-y-2">
                                {request.documents.map((document) => (
                                  <li
                                    className="flex items-center gap-2 text-sm text-slate-700"
                                    key={document.name}
                                  >
                                    <span
                                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                        document.received
                                          ? 'bg-emerald-100 text-emerald-700'
                                          : 'bg-amber-100 text-amber-700'
                                      }`}
                                    >
                                      {document.received ? (
                                        <Icon name="check" className="h-3 w-3" />
                                      ) : (
                                        <span aria-hidden="true" className="text-xs">!</span>
                                      )}
                                    </span>
                                    <span className="min-w-0 flex-1">{t(documentKeys[document.name])}</span>
                                    <span className="whitespace-nowrap text-[11px] text-slate-500">
                                      {t(
                                        document.received
                                          ? 'assistance.documentReceived'
                                          : 'assistance.documentMissing',
                                      )}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="lg:min-w-[180px]">
                              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                {t('assistance.deskRemarks')}
                              </h3>
                              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-700">
                                {t(remarksKeys[request.status])}
                              </p>
                              {role !== 'resident' && (
                                <div className="mt-4">{renderActions(request)}</div>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
              {visibleRequests.length === 0 && (
                <tr>
                  <td
                    className="px-5 py-12 text-center text-sm text-slate-500"
                    colSpan={role === 'resident' ? 7 : 8}
                  >
                    {t('assistance.noResults')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-3 text-[11px] leading-5 text-slate-500">
          {t('assistance.demoNote')}
        </div>
      </section>
    </section>
  );
}
