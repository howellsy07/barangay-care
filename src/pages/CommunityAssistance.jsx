import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';

const categories = [
  { value: 'All', labelKey: 'assistance.categoryAll' },
  { value: 'Medical Assistance', labelKey: 'assistance.categoryMedical' },
  { value: 'Financial Aid', labelKey: 'assistance.categoryFinancial' },
  { value: 'Burial Assistance', labelKey: 'assistance.categoryBurial' },
  { value: 'Certificate of Indigency', labelKey: 'assistance.categoryIndigency' },
];

const requestDocumentOptions = [
  { name: 'Valid Government / Barangay ID', labelKey: 'assistance.form.documentId' },
  { name: 'Barangay Indigency / Proof of Residency', labelKey: 'assistance.form.documentResidency' },
  {
    name: 'Medical Abstract / Hospital Bill / Death Certificate',
    labelKey: 'assistance.form.documentSupporting',
  },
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
  'Valid Government / Barangay ID': 'assistance.form.documentId',
  'Barangay Indigency / Proof of Residency': 'assistance.form.documentResidency',
  'Medical Abstract / Hospital Bill / Death Certificate': 'assistance.form.documentSupporting',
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

function createInitialRequestForm(residentName = '', purok = '') {
  return {
    category: '',
    resident: residentName,
    purok,
    contact: '',
    amount: '',
    purpose: '',
    documents: [],
  };
}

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
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [requestForm, setRequestForm] = useState(() =>
    createInitialRequestForm(role === 'resident' ? currentUser.name : '', role === 'resident' ? 'Purok 3' : ''),
  );
  const [formErrors, setFormErrors] = useState({});
  const [successRequestId, setSuccessRequestId] = useState('');
  const requestTriggerRef = useRef(null);
  const requestDialogRef = useRef(null);
  const firstFormFieldRef = useRef(null);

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

  useEffect(() => {
    if (!isRequestModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstFormFieldRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsRequestModalOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = requestDialogRef.current?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
      );
      if (!focusableElements?.length) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      requestTriggerRef.current?.focus();
    };
  }, [isRequestModalOpen]);

  function openRequestModal() {
    setRequestForm(
      createInitialRequestForm(
        role === 'resident' ? currentUser.name : '',
        role === 'resident' ? 'Purok 3' : '',
      ),
    );
    setFormErrors({});
    setIsRequestModalOpen(true);
  }

  function updateFormField(field, value) {
    setRequestForm((currentForm) => ({ ...currentForm, [field]: value }));
    setFormErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function updateRequestCategory(category) {
    setRequestForm((currentForm) => ({
      ...currentForm,
      category,
      amount:
        category === 'Certificate of Indigency'
          ? '0'
          : currentForm.category === 'Certificate of Indigency'
            ? ''
            : currentForm.amount,
    }));
    setFormErrors((currentErrors) => {
      const nextErrors = { ...currentErrors };
      delete nextErrors.category;
      delete nextErrors.amount;
      return nextErrors;
    });
  }

  function toggleDocument(documentName) {
    const documents = requestForm.documents.includes(documentName)
      ? requestForm.documents.filter((name) => name !== documentName)
      : [...requestForm.documents, documentName];
    updateFormField('documents', documents);
  }

  function validateRequestForm() {
    const errors = {};
    if (!requestForm.category) errors.category = 'assistance.form.validation.category';
    if (requestForm.resident.trim().length < 3) {
      errors.resident = 'assistance.form.validation.resident';
    }
    if (!requestForm.purok) errors.purok = 'assistance.form.validation.purok';
    if (!/^09\d{9}$/.test(requestForm.contact.trim())) {
      errors.contact = 'assistance.form.validation.contact';
    }
    if (
      requestForm.category !== 'Certificate of Indigency' &&
      (!Number.isFinite(Number(requestForm.amount)) || Number(requestForm.amount) <= 0)
    ) {
      errors.amount = 'assistance.form.validation.amount';
    }
    if (requestForm.purpose.trim().length < 15) {
      errors.purpose = 'assistance.form.validation.purpose';
    }
    if (requestForm.documents.length === 0) {
      errors.documents = 'assistance.form.validation.documents';
    }
    return errors;
  }

  function handleRequestSubmit(event) {
    event.preventDefault();
    const errors = validateRequestForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const currentYear = new Date().getFullYear();
    const maxSequence = requests.reduce((max, request) => {
      const match = request.id.match(/^AST-(\d{4})-(\d+)$/);
      return match && Number(match[1]) === currentYear
        ? Math.max(max, Number(match[2]))
        : max;
    }, 0);
    const id = `AST-${currentYear}-${String(maxSequence + 1).padStart(3, '0')}`;
    const locale = lang === 'tl' ? 'fil-PH' : 'en-PH';
    const date = new Intl.DateTimeFormat(locale, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
    const newRequest = {
      id,
      category: requestForm.category,
      resident: requestForm.resident.trim(),
      purok: requestForm.purok,
      amount:
        requestForm.category === 'Certificate of Indigency'
          ? 0
          : Number(requestForm.amount),
      purpose: requestForm.purpose.trim(),
      date,
      status: 'Pending',
      documents: requestForm.documents.map((name) => ({ name, received: true })),
    };

    setRequests((currentRequests) => [newRequest, ...currentRequests]);
    setCategoryFilter('All');
    setStatusFilter('All');
    setSearch('');
    setExpandedRequestId(null);
    setSuccessRequestId(id);
    setIsRequestModalOpen(false);
  }

  function formatAmount(amount) {
    if (!amount) return null;
    return new Intl.NumberFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
      style: 'currency',
      currency: 'PHP',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function translatePurpose(purpose) {
    const translationKey = purposeKeys[purpose];
    return translationKey ? t(translationKey) : purpose;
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
    <Fragment>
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
              onClick={openRequestModal}
              ref={requestTriggerRef}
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

        {successRequestId && (
          <div
            aria-live="polite"
            className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            role="status"
          >
            <span>{t('assistance.form.success', { id: successRequestId })}</span>
            <button
              aria-label={t('assistance.form.dismissSuccess')}
              className="shrink-0 rounded p-1 hover:bg-emerald-100"
              onClick={() => setSuccessRequestId('')}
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
                          {translatePurpose(request.purpose)}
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
                                {translatePurpose(request.purpose)}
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
    {isRequestModalOpen && (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6"
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsRequestModalOpen(false);
        }}
      >
        <section
          ref={requestDialogRef}
          aria-labelledby="assistance-form-title"
          aria-describedby="assistance-form-description"
          aria-modal="true"
          className="max-h-[calc(100vh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100vh-3rem)]"
          role="dialog"
        >
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                {t('title.brandline')}
              </p>
              <h2 id="assistance-form-title" className="mt-1 text-lg font-bold text-slate-900">
                {t('assistance.form.title')}
              </h2>
              <p id="assistance-form-description" className="mt-1 text-sm text-slate-500">
                {t('assistance.form.description')}
              </p>
            </div>
            <button
              aria-label={t('assistance.form.close')}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
              onClick={() => setIsRequestModalOpen(false)}
              type="button"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </div>

          <form
            className="space-y-5 px-5 py-5 sm:px-7 sm:py-6"
            noValidate
            onSubmit={handleRequestSubmit}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                {t('assistance.form.category')} <span className="text-rose-600">*</span>
                <select
                  aria-describedby={formErrors.category ? 'assistance-category-error' : undefined}
                  aria-invalid={Boolean(formErrors.category)}
                  className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                    formErrors.category
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                      : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                  }`}
                  onChange={(event) => updateRequestCategory(event.target.value)}
                  ref={firstFormFieldRef}
                  required
                  value={requestForm.category}
                >
                  <option value="">{t('assistance.form.selectCategory')}</option>
                  {categories.filter((category) => category.value !== 'All').map((category) => (
                    <option key={category.value} value={category.value}>
                      {t(category.labelKey)}
                    </option>
                  ))}
                </select>
                {formErrors.category && (
                  <span
                    className="mt-1 block text-xs font-normal text-rose-700"
                    id="assistance-category-error"
                  >
                    {t(formErrors.category)}
                  </span>
                )}
              </label>

              <label className="text-sm font-medium text-slate-700">
                {t('assistance.form.applicant')} <span className="text-rose-600">*</span>
                <input
                  aria-describedby={
                    formErrors.resident
                      ? 'assistance-applicant-error'
                      : role === 'resident'
                        ? 'assistance-applicant-hint'
                        : undefined
                  }
                  aria-invalid={Boolean(formErrors.resident)}
                  autoComplete="name"
                  className={`mt-1.5 h-11 w-full rounded-lg border px-3 text-sm text-slate-800 outline-none focus:ring-2 ${
                    formErrors.resident
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                      : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                  } ${role === 'resident' ? 'bg-slate-50' : 'bg-white'}`}
                  minLength={3}
                  onChange={(event) => updateFormField('resident', event.target.value)}
                  readOnly={role === 'resident'}
                  required
                  value={requestForm.resident}
                />
                {role === 'resident' && (
                  <span className="mt-1 block text-xs font-normal text-slate-500" id="assistance-applicant-hint">
                    {t('assistance.form.applicantLocked', { name: currentUser.name })}
                  </span>
                )}
                {formErrors.resident && (
                  <span
                    className="mt-1 block text-xs font-normal text-rose-700"
                    id="assistance-applicant-error"
                  >
                    {t(formErrors.resident)}
                  </span>
                )}
              </label>

              <label className="text-sm font-medium text-slate-700">
                {t('assistance.form.purok')} <span className="text-rose-600">*</span>
                <select
                  aria-describedby={formErrors.purok ? 'assistance-purok-error' : undefined}
                  aria-invalid={Boolean(formErrors.purok)}
                  className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                    formErrors.purok
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                      : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                  }`}
                  onChange={(event) => updateFormField('purok', event.target.value)}
                  required
                  value={requestForm.purok}
                >
                  <option value="">{t('assistance.form.selectPurok')}</option>
                  {Array.from({ length: 7 }, (_, index) => `Purok ${index + 1}`).map((purok) => (
                    <option key={purok} value={purok}>{purok}</option>
                  ))}
                </select>
                {formErrors.purok && (
                  <span className="mt-1 block text-xs font-normal text-rose-700" id="assistance-purok-error">
                    {t(formErrors.purok)}
                  </span>
                )}
              </label>

              <label className="text-sm font-medium text-slate-700">
                {t('assistance.form.contact')} <span className="text-rose-600">*</span>
                <input
                  aria-describedby={formErrors.contact ? 'assistance-contact-error' : 'assistance-contact-hint'}
                  aria-invalid={Boolean(formErrors.contact)}
                  autoComplete="tel"
                  className={`mt-1.5 h-11 w-full rounded-lg border px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                    formErrors.contact
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                      : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                  }`}
                  inputMode="numeric"
                  maxLength={11}
                  onChange={(event) => updateFormField('contact', event.target.value)}
                  pattern="09[0-9]{9}"
                  placeholder="09171234567"
                  required
                  type="tel"
                  value={requestForm.contact}
                />
                <span className="mt-1 block text-xs font-normal text-slate-500" id="assistance-contact-hint">
                  {t('assistance.form.contactHint')}
                </span>
                {formErrors.contact && (
                  <span className="mt-1 block text-xs font-normal text-rose-700" id="assistance-contact-error">
                    {t(formErrors.contact)}
                  </span>
                )}
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                {t('assistance.form.amount')}
                {requestForm.category !== 'Certificate of Indigency' && (
                  <span className="text-rose-600"> *</span>
                )}
                <div className="relative mt-1.5">
                  <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-slate-500">
                    PHP
                  </span>
                  <input
                    aria-describedby={
                      formErrors.amount
                        ? 'assistance-amount-error'
                        : requestForm.category === 'Certificate of Indigency'
                          ? 'assistance-amount-hint'
                          : undefined
                    }
                    aria-invalid={Boolean(formErrors.amount)}
                    className={`h-11 w-full rounded-lg border pl-12 pr-3 text-sm text-slate-800 outline-none focus:ring-2 ${
                      formErrors.amount
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    } ${requestForm.category === 'Certificate of Indigency' ? 'bg-slate-100 text-slate-500' : 'bg-white'}`}
                    disabled={requestForm.category === 'Certificate of Indigency'}
                    min="0.01"
                    onChange={(event) => updateFormField('amount', event.target.value)}
                    required={requestForm.category !== 'Certificate of Indigency'}
                    step="0.01"
                    type="number"
                    value={requestForm.category === 'Certificate of Indigency' ? '0' : requestForm.amount}
                  />
                </div>
                {requestForm.category === 'Certificate of Indigency' && (
                  <span className="mt-1 block text-xs font-normal text-slate-500" id="assistance-amount-hint">
                    {t('assistance.form.amountDisabled')}
                  </span>
                )}
                {formErrors.amount && (
                  <span className="mt-1 block text-xs font-normal text-rose-700" id="assistance-amount-error">
                    {t(formErrors.amount)}
                  </span>
                )}
              </label>

              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                {t('assistance.form.purpose')} <span className="text-rose-600">*</span>
                <textarea
                  aria-describedby={formErrors.purpose ? 'assistance-purpose-error' : 'assistance-purpose-hint'}
                  aria-invalid={Boolean(formErrors.purpose)}
                  className={`mt-1.5 min-h-28 w-full rounded-lg border px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                    formErrors.purpose
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                      : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                  }`}
                  onChange={(event) => updateFormField('purpose', event.target.value)}
                  placeholder={t('assistance.form.purposePlaceholder')}
                  required
                  value={requestForm.purpose}
                />
                <span className="mt-1 block text-xs font-normal text-slate-500" id="assistance-purpose-hint">
                  {t('assistance.form.purposeHint')}
                </span>
                {formErrors.purpose && (
                  <span className="mt-1 block text-xs font-normal text-rose-700" id="assistance-purpose-error">
                    {t(formErrors.purpose)}
                  </span>
                )}
              </label>

              <fieldset
                aria-describedby={formErrors.documents ? 'assistance-documents-error' : undefined}
                className="sm:col-span-2"
              >
                <legend className="text-sm font-medium text-slate-700">
                  {t('assistance.form.documents')} <span className="text-rose-600">*</span>
                </legend>
                <p className="mt-1 text-xs text-slate-500">{t('assistance.form.documentsHint')}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {requestDocumentOptions.map((document) => {
                    const checked = requestForm.documents.includes(document.name);
                    return (
                      <label
                        className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-sm transition ${
                          checked
                            ? 'border-teal-300 bg-teal-50 text-slate-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                        key={document.name}
                      >
                        <input
                          aria-invalid={Boolean(formErrors.documents)}
                          checked={checked}
                          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                          onChange={() => toggleDocument(document.name)}
                          type="checkbox"
                        />
                        <span>{t(document.labelKey)}</span>
                      </label>
                    );
                  })}
                </div>
                {formErrors.documents && (
                  <span
                    className="mt-2 block text-xs font-normal text-rose-700"
                    id="assistance-documents-error"
                  >
                    {t(formErrors.documents)}
                  </span>
                )}
              </fieldset>
            </div>

            <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-100 bg-white pt-4 sm:flex-row sm:justify-end">
              <button
                className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                onClick={() => setIsRequestModalOpen(false)}
                type="button"
              >
                {t('assistance.form.cancel')}
              </button>
              <button
                className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                type="submit"
              >
                {t('assistance.form.submit')}
              </button>
            </div>
          </form>
        </section>
      </div>
    )}
    </Fragment>
  );
}
