import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';

const categories = [
  { value: 'All', labelKey: 'protection.filterAll' },
  { value: 'VAWC', labelKey: 'protection.categoryVawc' },
  { value: 'BCPC', labelKey: 'protection.categoryBcpc' },
  { value: 'Senior Citizen Welfare', labelKey: 'protection.categorySenior' },
  { value: 'PWD Assistance', labelKey: 'protection.categoryPwd' },
];

const ageGroups = [
  { value: 'Minor (<18)', labelKey: 'protection.ageMinor' },
  { value: 'Adult (18–59)', labelKey: 'protection.ageAdult' },
  { value: 'Senior (60+)', labelKey: 'protection.ageSenior' },
];

const riskLevels = [
  { value: 'Immediate / High Risk', labelKey: 'protection.riskHigh' },
  { value: 'Moderate', labelKey: 'protection.riskModerate' },
  { value: 'Routine Welfare Check', labelKey: 'protection.riskRoutine' },
];

const caseStatuses = [
  { value: 'Active Intake', labelKey: 'protection.statusActiveIntake' },
  { value: 'BPO Issued', labelKey: 'protection.statusBpo' },
  { value: 'Referred to CSWDO / PNP', labelKey: 'protection.statusReferred' },
  { value: 'Under Monitoring', labelKey: 'protection.statusMonitoring' },
  { value: 'Closed', labelKey: 'protection.statusClosed' },
];

const referralOptions = [
  { value: 'Barangay Protection Order (BPO)', labelKey: 'protection.agencyBpo' },
  { value: 'PNP Women & Children Desk', labelKey: 'protection.agencyPnp' },
  { value: 'Cabuyao CSWDO', labelKey: 'protection.agencyCswdo' },
  { value: 'Rural Health Unit', labelKey: 'protection.agencyRhu' },
  { value: 'DSWD Social Worker', labelKey: 'protection.agencyDswd' },
];

const statusStyles = {
  'Active Intake': 'bg-blue-50 text-blue-800 ring-blue-200',
  'BPO Issued': 'bg-rose-50 text-rose-800 ring-rose-200',
  'Referred to CSWDO / PNP': 'bg-violet-50 text-violet-800 ring-violet-200',
  'Under Monitoring': 'bg-amber-50 text-amber-800 ring-amber-200',
  Closed: 'bg-slate-100 text-slate-700 ring-slate-200',
};

const initialCases = [
  {
    id: 'PRT-2026-018',
    category: 'VAWC',
    clientName: 'Elena Marquez',
    maskedName: 'VAWC-ANON-014',
    ageGroup: 'Adult (18–59)',
    purok: 'Purok 2',
    risk: 'Immediate / High Risk',
    status: 'BPO Issued',
    date: '2026-12-10',
    referrals: ['Barangay Protection Order (BPO)', 'PNP Women & Children Desk', 'DSWD Social Worker'],
    isSensitive: true,
    narrativeKey: 'protection.sampleVawcNarrative',
    notes: [{ textKey: 'protection.sampleVawcNote', date: '2026-12-10' }],
  },
  {
    id: 'PRT-2026-017',
    category: 'BCPC',
    clientName: 'Noel Santiago',
    maskedName: 'BCPC-MINOR-009',
    ageGroup: 'Minor (<18)',
    purok: 'Purok 5',
    risk: 'Moderate',
    status: 'Referred to CSWDO / PNP',
    date: '2026-12-08',
    referrals: ['Cabuyao CSWDO', 'PNP Women & Children Desk'],
    isSensitive: true,
    narrativeKey: 'protection.sampleBcpcNarrative',
    notes: [{ textKey: 'protection.sampleBcpcNote', date: '2026-12-08' }],
  },
  {
    id: 'PRT-2026-016',
    category: 'Senior Citizen Welfare',
    clientName: 'Lourdes Villanueva',
    maskedName: 'SENIOR-CASE-016',
    ageGroup: 'Senior (60+)',
    purok: 'Purok 1',
    risk: 'Routine Welfare Check',
    status: 'Under Monitoring',
    date: '2026-12-06',
    referrals: ['Rural Health Unit'],
    isSensitive: false,
    narrativeKey: 'protection.sampleSeniorNarrative',
    notes: [{ textKey: 'protection.sampleSeniorNote', date: '2026-12-06' }],
  },
  {
    id: 'PRT-2026-015',
    category: 'PWD Assistance',
    clientName: 'Manuel Reyes',
    maskedName: 'PWD-CASE-015',
    ageGroup: 'Adult (18–59)',
    purok: 'Purok 7',
    risk: 'Moderate',
    status: 'Active Intake',
    date: '2026-12-04',
    referrals: ['Cabuyao CSWDO', 'Rural Health Unit'],
    isSensitive: false,
    narrativeKey: 'protection.samplePwdNarrative',
    notes: [],
  },
  {
    id: 'PRT-2026-014',
    category: 'VAWC',
    clientName: 'Marisol Dela Cruz',
    maskedName: 'VAWC-ANON-013',
    ageGroup: 'Adult (18–59)',
    purok: 'Purok 4',
    risk: 'Moderate',
    status: 'Closed',
    date: '2026-11-29',
    referrals: ['Cabuyao CSWDO'],
    isSensitive: true,
    narrativeKey: 'protection.sampleClosedNarrative',
    notes: [{ textKey: 'protection.sampleClosedNote', date: '2026-11-29' }],
  },
];

function createInitialReferralForm() {
  return {
    category: '',
    clientName: '',
    ageGroup: '',
    purok: '',
    contact: '',
    risk: '',
    referrals: [],
    summary: '',
  };
}

function getLocalDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function formatDate(value, lang) {
  return new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(`${value}T12:00:00`));
}

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2" />
      </>
    ),
    close: <path d="m18 6-12 12M6 6l12 12" />,
    plus: <path d="M12 5v14m-7-7h14" />,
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
  const statusKey = caseStatuses.find((item) => item.value === status)?.labelKey;
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {t(statusKey)}
    </span>
  );
}

export default function ProtectionRecords() {
  const { lang, t } = useLanguage();
  const { role, currentUser } = useRole();
  const [cases, setCases] = useState(initialCases);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
  const [referralForm, setReferralForm] = useState(createInitialReferralForm);
  const [formErrors, setFormErrors] = useState({});
  const [successCaseId, setSuccessCaseId] = useState('');
  const [noteDraft, setNoteDraft] = useState('');
  const referralTriggerRef = useRef(null);
  const referralDialogRef = useRef(null);
  const firstReferralFieldRef = useRef(null);
  const caseDrawerRef = useRef(null);
  const drawerHeadingRef = useRef(null);
  const lastDrawerTriggerRef = useRef(null);

  const selectedCase = cases.find((caseRecord) => caseRecord.id === selectedCaseId);
  const activeCases = cases.filter((caseRecord) => caseRecord.status !== 'Closed');
  const counters = [
    { key: 'protection.kpiActive', value: activeCases.length, tone: 'navy' },
    {
      key: 'protection.kpiVawc',
      value: activeCases.filter(
        (caseRecord) =>
          caseRecord.category === 'VAWC' ||
          caseRecord.referrals.includes('Barangay Protection Order (BPO)'),
      ).length,
      tone: 'rose',
    },
    {
      key: 'protection.kpiBcpc',
      value: activeCases.filter((caseRecord) => caseRecord.category === 'BCPC').length,
      tone: 'violet',
    },
    {
      key: 'protection.kpiCommunity',
      value: activeCases.filter(
        (caseRecord) =>
          caseRecord.category === 'Senior Citizen Welfare' || caseRecord.category === 'PWD Assistance',
      ).length,
      tone: 'teal',
    },
  ];

  const visibleCases = useMemo(() => {
    const query = search.trim().toLowerCase();
    return cases.filter((caseRecord) => {
      const matchesCategory =
        categoryFilter === 'All' || caseRecord.category === categoryFilter;
      const displayedName =
        role === 'staff' && caseRecord.isSensitive
          ? caseRecord.maskedName
          : caseRecord.clientName;
      const matchesSearch =
        !query ||
        [caseRecord.id, caseRecord.category, displayedName, caseRecord.purok].some((value) =>
          value.toLowerCase().includes(query),
        );
      return matchesCategory && matchesSearch;
    });
  }, [cases, categoryFilter, role, search]);

  useEffect(() => {
    if (!isReferralModalOpen && !selectedCaseId) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const activeDialog = isReferralModalOpen
      ? referralDialogRef.current
      : caseDrawerRef.current;
    if (isReferralModalOpen) firstReferralFieldRef.current?.focus();
    else drawerHeadingRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        if (isReferralModalOpen) setIsReferralModalOpen(false);
        else setSelectedCaseId(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = activeDialog?.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="-1"]',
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
      if (isReferralModalOpen) referralTriggerRef.current?.focus();
      else lastDrawerTriggerRef.current?.focus();
    };
  }, [isReferralModalOpen, selectedCaseId]);

  function openReferralModal() {
    setReferralForm(createInitialReferralForm());
    setFormErrors({});
    setIsReferralModalOpen(true);
  }

  function updateFormField(field, value) {
    setReferralForm((currentForm) => ({ ...currentForm, [field]: value }));
    setFormErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function toggleReferral(agency) {
    const referrals = referralForm.referrals.includes(agency)
      ? referralForm.referrals.filter((item) => item !== agency)
      : [...referralForm.referrals, agency];
    updateFormField('referrals', referrals);
  }

  function validateReferralForm() {
    const errors = {};
    if (!referralForm.category) errors.category = 'protection.validation.category';
    if (referralForm.clientName.trim().length < 3) {
      errors.clientName = 'protection.validation.clientName';
    }
    if (!referralForm.ageGroup) errors.ageGroup = 'protection.validation.ageGroup';
    if (!referralForm.purok) errors.purok = 'protection.validation.purok';
    if (!/^09\d{9}$/.test(referralForm.contact.trim())) {
      errors.contact = 'protection.validation.contact';
    }
    if (!referralForm.risk) errors.risk = 'protection.validation.risk';
    if (referralForm.summary.trim().length < 15) {
      errors.summary = 'protection.validation.summary';
    }
    return errors;
  }

  function submitReferral(event) {
    event.preventDefault();
    const errors = validateReferralForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => {
        referralDialogRef.current?.querySelector('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    const year = new Date().getFullYear();
    const maxSequence = cases.reduce((max, caseRecord) => {
      const match = caseRecord.id.match(/^PRT-(\d{4})-(\d+)$/);
      return match && Number(match[1]) === year
        ? Math.max(max, Number(match[2]))
        : max;
    }, 0);
    const id = `PRT-${year}-${String(maxSequence + 1).padStart(3, '0')}`;
    const sequence = String(maxSequence + 1).padStart(3, '0');
    const maskedPrefix =
      referralForm.category === 'VAWC'
        ? 'VAWC-ANON'
        : referralForm.category === 'BCPC'
          ? referralForm.ageGroup === 'Minor (<18)'
            ? 'BCPC-MINOR'
            : 'BCPC-ANON'
          : 'PROTECTION-ANON';
    const newCase = {
      id,
      category: referralForm.category,
      clientName: referralForm.clientName.trim(),
      maskedName: `${maskedPrefix}-${sequence}`,
      ageGroup: referralForm.ageGroup,
      purok: referralForm.purok,
      risk: referralForm.risk,
      status: 'Active Intake',
      date: getLocalDate(),
      referrals: referralForm.referrals,
      isSensitive:
        referralForm.category === 'VAWC' ||
        referralForm.category === 'BCPC' ||
        referralForm.ageGroup === 'Minor (<18)',
      narrative: referralForm.summary.trim(),
      notes: [],
    };

    setCases((currentCases) => [newCase, ...currentCases]);
    setCategoryFilter('All');
    setSearch('');
    setSuccessCaseId(id);
    setIsReferralModalOpen(false);
  }

  function updateCaseStatus(caseId, status) {
    const date = getLocalDate();
    setCases((currentCases) =>
      currentCases.map((caseRecord) =>
        caseRecord.id === caseId ? { ...caseRecord, status, date } : caseRecord,
      ),
    );
  }

  function addConfidentialNote() {
    const note = noteDraft.trim();
    if (!note || !selectedCaseId) return;
    const date = getLocalDate();
    setCases((currentCases) =>
      currentCases.map((caseRecord) =>
        caseRecord.id === selectedCaseId
          ? { ...caseRecord, date, notes: [...caseRecord.notes, { text: note, date }] }
          : caseRecord,
      ),
    );
    setNoteDraft('');
  }

  function categoryLabel(category) {
    return t(categories.find((item) => item.value === category)?.labelKey);
  }

  function ageLabel(ageGroup) {
    return t(ageGroups.find((item) => item.value === ageGroup)?.labelKey);
  }

  function caseNarrative(caseRecord) {
    return caseRecord.narrativeKey ? t(caseRecord.narrativeKey) : caseRecord.narrative;
  }

  function noteText(note) {
    return note.textKey ? t(note.textKey) : note.text;
  }

  if (role !== 'staff' && role !== 'protection') return null;

  return (
    <Fragment>
      <section className="mx-auto max-w-[1440px] space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-teal-700">{t('title.brandline')}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {t('title.protection')}
            </h1>
            <p className="mt-1 text-sm text-slate-500">{t('protection.intro')}</p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {t(role === 'protection' ? 'role.protectionLabel' : 'role.staffLabel')}
          </span>
        </div>

        <div
          className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-4 text-amber-950 shadow-sm sm:px-5"
          role="note"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
            <Icon name="lock" />
          </span>
          <div>
            <p className="text-sm font-bold">{t('protection.confidentiality')}</p>
            <p className="mt-1 text-xs leading-5 text-amber-900">{t('protection.confidentialityDetail')}</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {counters.map((counter) => {
            const tone = {
              navy: 'bg-slate-100 text-navy-700',
              rose: 'bg-rose-50 text-rose-700',
              violet: 'bg-violet-50 text-violet-700',
              teal: 'bg-teal-50 text-teal-700',
            }[counter.tone];
            return (
              <article
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
                key={counter.key}
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">{t(counter.key)}</p>
                  <p className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {counter.value}
                  </p>
                </div>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
                  <Icon name="shield" />
                </span>
              </article>
            );
          })}
        </div>

        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">{t('protection.searchLabel')}</span>
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <input
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t('protection.searchPlaceholder')}
                  type="search"
                  value={search}
                />
              </label>
              <button
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                onClick={openReferralModal}
                ref={referralTriggerRef}
                type="button"
              >
                <Icon name="plus" className="h-[18px] w-[18px]" />
                {t('protection.newReferral')}
              </button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t('protection.filterLabel')}>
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
          </div>

          {successCaseId && (
            <div
              aria-live="polite"
              className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              role="status"
            >
              <span>{t('protection.success', { id: successCaseId })}</span>
              <button
                aria-label={t('protection.dismissSuccess')}
                className="shrink-0 rounded p-1 hover:bg-emerald-100"
                onClick={() => setSuccessCaseId('')}
                type="button"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>

        <section
          aria-labelledby="protection-cases-heading"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 id="protection-cases-heading" className="text-base font-semibold text-slate-900">
                {t('protection.tableTitle')}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {t('protection.resultCount', { shown: visibleCases.length, total: cases.length })}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] divide-y divide-slate-100 text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  {[
                    'protection.caseId',
                    'protection.category',
                    'protection.clientAge',
                    'protection.purok',
                    'protection.status',
                    'protection.lastUpdated',
                    'protection.details',
                  ].map((key) => (
                    <th
                      className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 first:pl-5 last:pr-5"
                      key={key}
                      scope="col"
                    >
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleCases.map((caseRecord) => {
                  const masked = role === 'staff' && caseRecord.isSensitive;
                  return (
                    <tr className="align-top transition hover:bg-slate-50/70" key={caseRecord.id}>
                      <td className="whitespace-nowrap px-4 py-4 pl-5 text-xs font-semibold text-navy-700">
                        {caseRecord.id}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-slate-800">
                        {categoryLabel(caseRecord.category)}
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-sm font-medium text-slate-800">
                          {masked ? caseRecord.maskedName : caseRecord.clientName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {masked ? t('protection.restrictedAge') : ageLabel(caseRecord.ageGroup)}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                        {caseRecord.purok}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <StatusBadge status={caseRecord.status} t={t} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-600">
                        {formatDate(caseRecord.date, lang)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 pr-5">
                        <button
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                          onClick={(event) => {
                            lastDrawerTriggerRef.current = event.currentTarget;
                            setNoteDraft('');
                            setSelectedCaseId(caseRecord.id);
                          }}
                          type="button"
                        >
                          {t('protection.viewDetails')}
                          <Icon name="chevron" className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {visibleCases.length === 0 && (
                  <tr>
                    <td className="px-5 py-12 text-center text-sm text-slate-500" colSpan={7}>
                      {t('protection.noCases')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 px-5 py-3 text-[11px] leading-5 text-slate-500">
            {t('protection.sampleNote')}
          </div>
        </section>
      </section>

      {selectedCase && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-slate-950/50"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedCaseId(null);
          }}
        >
          <aside
            ref={caseDrawerRef}
            aria-labelledby="protection-drawer-title"
            aria-modal="true"
            className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
            role="dialog"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {selectedCase.id}
                </p>
                <h2
                  id="protection-drawer-title"
                  className="mt-1 text-lg font-bold text-slate-900"
                  ref={drawerHeadingRef}
                  tabIndex={-1}
                >
                  {t('protection.caseDetails')}
                </h2>
              </div>
              <button
                aria-label={t('protection.closeDetails')}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                onClick={() => setSelectedCaseId(null)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="space-y-6 px-5 py-5 sm:px-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {categoryLabel(selectedCase.category)}
                    </p>
                    <p className="mt-1 text-base font-semibold text-slate-900">
                      {role === 'staff' && selectedCase.isSensitive
                        ? selectedCase.maskedName
                        : selectedCase.clientName}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {selectedCase.purok} ·{' '}
                      {role === 'staff' && selectedCase.isSensitive
                        ? t('protection.restrictedAge')
                        : ageLabel(selectedCase.ageGroup)}
                    </p>
                  </div>
                  <StatusBadge status={selectedCase.status} t={t} />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-500">{t('protection.riskLevel')}</span>
                  {role === 'protection' ? (
                    <span className="rounded-full bg-rose-50 px-2.5 py-1 font-semibold text-rose-800">
                      {t(riskLevels.find((risk) => risk.value === selectedCase.risk)?.labelKey)}
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-600">
                      {t('protection.restrictedRisk')}
                    </span>
                  )}
                  <span className="text-slate-400">·</span>
                  <span className="text-slate-600">{formatDate(selectedCase.date, lang)}</span>
                </div>
              </div>

              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('protection.narrative')}
                </h3>
                {role === 'staff' && selectedCase.isSensitive ? (
                  <div className="mt-2 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                    <Icon name="lock" className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>{t('protection.lockedNotice')}</p>
                  </div>
                ) : (
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                    {caseNarrative(selectedCase)}
                  </p>
                )}
              </section>

              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('protection.referralTracking')}
                </h3>
                {role === 'protection' ? (
                  selectedCase.referrals.length > 0 ? (
                    <ul className="mt-2 space-y-2">
                      {selectedCase.referrals.map((agency) => (
                        <li className="flex items-center gap-2 text-sm text-slate-700" key={agency}>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                            <Icon name="check" className="h-3 w-3" />
                          </span>
                          {t(referralOptions.find((option) => option.value === agency)?.labelKey)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500">{t('protection.noReferrals')}</p>
                  )
                ) : (
                  <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-600">
                    {t('protection.restrictedTracking')}
                  </p>
                )}
              </section>

              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('protection.interventionNotes')}
                </h3>
                {role === 'protection' ? (
                  <>
                    {selectedCase.notes.length > 0 ? (
                      <ul className="mt-2 space-y-3">
                        {selectedCase.notes.map((note, index) => (
                          <li
                            className="rounded-lg border border-purple-100 bg-purple-50/70 p-3"
                            key={`${selectedCase.id}-note-${index}`}
                          >
                            <p className="text-sm leading-6 text-slate-700">{noteText(note)}</p>
                            <p className="mt-1 text-[11px] text-slate-500">{formatDate(note.date, lang)}</p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-sm text-slate-500">{t('protection.noNotes')}</p>
                    )}
                    <label className="mt-4 block text-sm font-medium text-slate-700">
                      {t('protection.addNoteLabel')}
                      <textarea
                        className="mt-1.5 min-h-24 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                        onChange={(event) => setNoteDraft(event.target.value)}
                        placeholder={t('protection.notePlaceholder')}
                        value={noteDraft}
                      />
                    </label>
                    <button
                      className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      disabled={!noteDraft.trim()}
                      onClick={addConfidentialNote}
                      type="button"
                    >
                      {t('protection.addNote')}
                    </button>
                  </>
                ) : (
                  <div className="mt-2 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
                    <Icon name="lock" className="mt-0.5 h-5 w-5 shrink-0" />
                    <p>{t('protection.lockedNotice')}</p>
                  </div>
                )}
              </section>

              {role === 'protection' && (
                <label className="block text-sm font-medium text-slate-700">
                  {t('protection.updateStatus')}
                  <select
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    onChange={(event) => updateCaseStatus(selectedCase.id, event.target.value)}
                    value={selectedCase.status}
                  >
                    {caseStatuses.map((status) => (
                      <option key={status.value} value={status.value}>
                        {t(status.labelKey)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          </aside>
        </div>
      )}

      {isReferralModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsReferralModalOpen(false);
          }}
        >
          <section
            ref={referralDialogRef}
            aria-labelledby="protection-referral-title"
            aria-describedby="protection-referral-description"
            aria-modal="true"
            className="max-h-[calc(100vh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100vh-3rem)]"
            role="dialog"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {t('protection.confidentiality')}
                </p>
                <h2 id="protection-referral-title" className="mt-1 text-lg font-bold text-slate-900">
                  {t('protection.referralTitle')}
                </h2>
                <p id="protection-referral-description" className="mt-1 text-sm text-slate-500">
                  {t('protection.referralDescription')}
                </p>
              </div>
              <button
                aria-label={t('protection.closeReferral')}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                onClick={() => setIsReferralModalOpen(false)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>

            <form className="space-y-5 px-5 py-5 sm:px-7 sm:py-6" noValidate onSubmit={submitReferral}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  {t('protection.formCategory')} <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.category ? 'protection-category-error' : undefined}
                    aria-invalid={Boolean(formErrors.category)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.category
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('category', event.target.value)}
                    ref={firstReferralFieldRef}
                    required
                    value={referralForm.category}
                  >
                    <option value="">{t('protection.selectCategory')}</option>
                    {categories.filter((category) => category.value !== 'All').map((category) => (
                      <option key={category.value} value={category.value}>
                        {t(category.labelKey)}
                      </option>
                    ))}
                  </select>
                  {formErrors.category && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-category-error">
                      {t(formErrors.category)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('protection.formClientName')} <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.clientName ? 'protection-client-error' : undefined}
                    aria-invalid={Boolean(formErrors.clientName)}
                    autoComplete="name"
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none focus:ring-2 ${
                      formErrors.clientName
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    minLength={3}
                    onChange={(event) => updateFormField('clientName', event.target.value)}
                    required
                    value={referralForm.clientName}
                  />
                  {formErrors.clientName && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-client-error">
                      {t(formErrors.clientName)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('protection.formAgeGroup')} <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.ageGroup ? 'protection-age-error' : undefined}
                    aria-invalid={Boolean(formErrors.ageGroup)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.ageGroup
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('ageGroup', event.target.value)}
                    required
                    value={referralForm.ageGroup}
                  >
                    <option value="">{t('protection.selectAgeGroup')}</option>
                    {ageGroups.map((ageGroup) => (
                      <option key={ageGroup.value} value={ageGroup.value}>
                        {t(ageGroup.labelKey)}
                      </option>
                    ))}
                  </select>
                  {formErrors.ageGroup && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-age-error">
                      {t(formErrors.ageGroup)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('protection.formPurok')} <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.purok ? 'protection-purok-error' : undefined}
                    aria-invalid={Boolean(formErrors.purok)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.purok
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('purok', event.target.value)}
                    required
                    value={referralForm.purok}
                  >
                    <option value="">{t('protection.selectPurok')}</option>
                    {Array.from({ length: 7 }, (_, index) => `Purok ${index + 1}`).map((purok) => (
                      <option key={purok} value={purok}>{purok}</option>
                    ))}
                  </select>
                  {formErrors.purok && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-purok-error">
                      {t(formErrors.purok)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('protection.formContact')} <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.contact ? 'protection-contact-error' : 'protection-contact-hint'}
                    aria-invalid={Boolean(formErrors.contact)}
                    autoComplete="tel"
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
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
                    value={referralForm.contact}
                  />
                  <span className="mt-1 block text-xs font-normal text-slate-500" id="protection-contact-hint">
                    {t('protection.formContactHint')}
                  </span>
                  {formErrors.contact && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-contact-error">
                      {t(formErrors.contact)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('protection.formRisk')} <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.risk ? 'protection-risk-error' : undefined}
                    aria-invalid={Boolean(formErrors.risk)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.risk
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('risk', event.target.value)}
                    required
                    value={referralForm.risk}
                  >
                    <option value="">{t('protection.selectRisk')}</option>
                    {riskLevels.map((risk) => (
                      <option key={risk.value} value={risk.value}>
                        {t(risk.labelKey)}
                      </option>
                    ))}
                  </select>
                  {formErrors.risk && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-risk-error">
                      {t(formErrors.risk)}
                    </span>
                  )}
                </label>

                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-medium text-slate-700">
                    {t('protection.formReferrals')}
                  </legend>
                  <p className="mt-1 text-xs text-slate-500">{t('protection.formReferralsHint')}</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {referralOptions.map((option) => {
                      const checked = referralForm.referrals.includes(option.value);
                      return (
                        <label
                          className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-sm transition ${
                            checked
                              ? 'border-teal-300 bg-teal-50 text-slate-800'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          key={option.value}
                        >
                          <input
                            checked={checked}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            onChange={() => toggleReferral(option.value)}
                            type="checkbox"
                          />
                          <span>{t(option.labelKey)}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  {t('protection.formSummary')} <span className="text-rose-600">*</span>
                  <textarea
                    aria-describedby={formErrors.summary ? 'protection-summary-error' : 'protection-summary-hint'}
                    aria-invalid={Boolean(formErrors.summary)}
                    className={`mt-1.5 min-h-28 w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                      formErrors.summary
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('summary', event.target.value)}
                    placeholder={t('protection.formSummaryPlaceholder')}
                    required
                    value={referralForm.summary}
                  />
                  <span className="mt-1 block text-xs font-normal text-slate-500" id="protection-summary-hint">
                    {t('protection.formSummaryHint')}
                  </span>
                  {formErrors.summary && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="protection-summary-error">
                      {t(formErrors.summary)}
                    </span>
                  )}
                </label>
              </div>

              <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-100 bg-white pt-4 sm:flex-row sm:justify-end">
                <button
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                  onClick={() => setIsReferralModalOpen(false)}
                  type="button"
                >
                  {t('protection.cancel')}
                </button>
                <button
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                  type="submit"
                >
                  {t('protection.submit')}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </Fragment>
  );
}
