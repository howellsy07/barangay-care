import { Fragment, useEffect, useMemo, useRef, useState } from 'react';

const statuses = [
  'Logged',
  'Lupon Mediation',
  'Pangkat Conciliation',
  'Settled',
  'CFA Issued',
];

const filters = ['All', ...statuses];

const incidentCategories = [
  'Noise Disturbance',
  'Property / Boundary Dispute',
  'Unpaid Debt / Financial Dispute',
  'Minor Physical Injury',
  'Malicious Mischief',
  'Domestic / Family Dispute',
  'Other',
];

const puroks = Array.from({ length: 7 }, (_, index) => `Purok ${index + 1}`);

const officers = [
  'Kagawad Lourdes Mendoza',
  'Kagawad Renato Bautista',
  'Kagawad Estela Garcia',
];

function getLocalDateTime() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 16);
}

function createInitialForm() {
  return {
    category: '',
    complainant: '',
    contact: '',
    respondent: '',
    purok: '',
    location: '',
    incidentDateTime: getLocalDateTime(),
    officer: officers[0],
    narrative: '',
  };
}

const initialCases = [
  {
    id: 'BLT-2026-014',
    type: 'Property boundary dispute',
    summary: 'Fence placement along a shared residential lot boundary.',
    complainant: 'Ernesto de la Cruz',
    respondent: 'Ramon Villanueva',
    purok: 'Purok 1',
    location: 'Maharlika Street',
    dateFiled: 'Dec 2, 2026',
    hearing: 'Dec 5, 2026 · 9:00 AM',
    status: 'Lupon Mediation',
    narrative:
      'The complainant reports that a recently repaired fence may extend beyond the agreed property line. Both parties requested barangay assistance to review their survey documents and discuss a resolution.',
    luponOfficer: 'Kagawad Lourdes Mendoza',
  },
  {
    id: 'BLT-2026-013',
    type: 'Noise disturbance',
    summary: 'Repeated late-night noise reported by nearby residents.',
    complainant: 'Gloria Ramos',
    respondent: 'Mark Anthony Flores',
    purok: 'Purok 3',
    location: 'Sampaguita Lane',
    dateFiled: 'Dec 1, 2026',
    hearing: 'Dec 4, 2026 · 2:00 PM',
    status: 'Logged',
    narrative:
      'The complainant requests assistance regarding loud music late at night. The desk recorded the concern and will invite both parties for an initial discussion.',
    luponOfficer: 'Kagawad Renato Bautista',
  },
  {
    id: 'BLT-2026-012',
    type: 'Unpaid personal debt',
    summary: 'Request for mediation regarding an outstanding personal loan.',
    complainant: 'Marites Dizon',
    respondent: 'Alvin Mercado',
    purok: 'Purok 6',
    location: 'Rizal Avenue',
    dateFiled: 'Nov 29, 2026',
    hearing: 'Dec 3, 2026 · 10:00 AM',
    status: 'Pangkat Conciliation',
    narrative:
      'The parties were unable to reach an agreement during the initial Lupon conference. The matter was referred to the Pangkat for a further conciliation meeting.',
    luponOfficer: 'Kagawad Estela Garcia',
  },
  {
    id: 'BLT-2026-011',
    type: 'Minor physical injury',
    summary: 'Neighbor dispute resulting in a reported minor injury.',
    complainant: 'Noel Santiago',
    respondent: 'Dennis Bautista',
    purok: 'Purok 2',
    location: 'Near the community court',
    dateFiled: 'Nov 27, 2026',
    hearing: 'Dec 1, 2026 · 1:30 PM',
    status: 'Settled',
    narrative:
      'Both parties attended the scheduled conference, acknowledged the incident, and agreed to avoid further confrontation. The settlement was documented by the desk.',
    luponOfficer: 'Kagawad Lourdes Mendoza',
  },
  {
    id: 'BLT-2026-010',
    type: 'Malicious mischief',
    summary: 'Damage to a garden gate reported after a neighborhood dispute.',
    complainant: 'Carmela Reyes',
    respondent: 'Rogelio Manalo',
    purok: 'Purok 5',
    location: 'Acacia Road',
    dateFiled: 'Nov 25, 2026',
    hearing: 'No agreement · Dec 1, 2026',
    status: 'CFA Issued',
    narrative:
      'The parties attended barangay proceedings but did not reach an amicable settlement. A Certificate to File Action was issued after completion of the required conciliation process.',
    luponOfficer: 'Kagawad Renato Bautista',
  },
  {
    id: 'BLT-2026-009',
    type: 'Obstruction of shared access',
    summary: 'Concern about items restricting access to a shared pathway.',
    complainant: 'Rogelio Mendoza',
    respondent: 'Teresa Navarro',
    purok: 'Purok 4',
    location: 'Ilaya Street',
    dateFiled: 'Nov 23, 2026',
    hearing: 'Dec 6, 2026 · 3:00 PM',
    status: 'Lupon Mediation',
    narrative:
      'The complainant reports that stored materials are restricting access along a shared pathway. The Lupon will review the location and hear both parties at the scheduled mediation.',
    luponOfficer: 'Kagawad Estela Garcia',
  },
];

const statusStyles = {
  Logged: 'bg-slate-100 text-slate-700 ring-slate-200',
  'Lupon Mediation': 'bg-blue-50 text-blue-700 ring-blue-200',
  'Pangkat Conciliation': 'bg-violet-50 text-violet-700 ring-violet-200',
  Settled: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'CFA Issued': 'bg-amber-50 text-amber-800 ring-amber-200',
};

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    cases: (
      <>
        <path d="M8 6h13M8 12h13M8 18h13" />
        <path d="M3 6h.01M3 12h.01M3 18h.01" />
      </>
    ),
    mediation: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      </>
    ),
    pangkat: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20v-1a6 6 0 0 1 12 0v1M16 5.5a3 3 0 0 1 0 5.8M18 14a5 5 0 0 1 3 4.6V20" />
      </>
    ),
    settled: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    plus: <path d="M12 5v14m-7-7h14" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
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

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

export default function IncidentReporting() {
  const [cases, setCases] = useState(initialCases);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedCaseId, setExpandedCaseId] = useState(null);
  const [isIncidentModalOpen, setIsIncidentModalOpen] = useState(false);
  const [incidentForm, setIncidentForm] = useState(createInitialForm);
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const firstModalFieldRef = useRef(null);
  const incidentDialogRef = useRef(null);
  const incidentTriggerRef = useRef(null);

  const counts = useMemo(
    () => ({
      total: cases.length,
      lupon: cases.filter((incident) => incident.status === 'Lupon Mediation').length,
      pangkat: cases.filter((incident) => incident.status === 'Pangkat Conciliation').length,
      settled: cases.filter((incident) => ['Settled', 'CFA Issued'].includes(incident.status)).length,
    }),
    [cases],
  );

  const filteredCases = useMemo(() => {
    const query = search.trim().toLowerCase();
    return cases.filter((incident) => {
      const matchesStatus = activeFilter === 'All' || incident.status === activeFilter;
      const matchesSearch =
        !query ||
        [
          incident.id,
          incident.complainant,
          incident.respondent,
          incident.purok,
          incident.location,
        ].some((value) => value.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
  }, [activeFilter, cases, search]);

  function updateStatus(caseId, status) {
    setCases((currentCases) =>
      currentCases.map((incident) =>
        incident.id === caseId ? { ...incident, status } : incident,
      ),
    );
  }

  useEffect(() => {
    if (!isIncidentModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstModalFieldRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsIncidentModalOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusableElements = incidentDialogRef.current?.querySelectorAll(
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
      incidentTriggerRef.current?.focus();
    };
  }, [isIncidentModalOpen]);

  function openIncidentModal() {
    setIncidentForm(createInitialForm());
    setFormErrors({});
    setIsIncidentModalOpen(true);
  }

  function updateFormField(field, value) {
    setIncidentForm((currentForm) => ({ ...currentForm, [field]: value }));
    setFormErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function validateIncidentForm() {
    const errors = {};
    if (!incidentForm.category) errors.category = 'Select an incident category.';
    if (incidentForm.complainant.trim().length < 3) {
      errors.complainant = 'Enter a name with at least 3 characters.';
    }
    if (!/^09\d{9}$/.test(incidentForm.contact.trim())) {
      errors.contact = 'Enter an 11-digit Philippine mobile number starting with 09.';
    }
    if (incidentForm.respondent.trim().length < 3) {
      errors.respondent = 'Enter a name with at least 3 characters.';
    }
    if (!incidentForm.purok) errors.purok = 'Select a purok.';
    if (!incidentForm.incidentDateTime) errors.incidentDateTime = 'Select the incident date and time.';
    if (incidentForm.narrative.trim().length < 15) {
      errors.narrative = 'Enter at least 15 characters describing the incident.';
    }
    return errors;
  }

  function handleIncidentSubmit(event) {
    event.preventDefault();
    const errors = validateIncidentForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const maxSequence = cases.reduce((max, incident) => {
      const match = incident.id.match(/^BLT-\d{4}-(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);
    const currentYear = new Date().getFullYear();
    const id = `BLT-${currentYear}-${String(maxSequence + 1).padStart(3, '0')}`;
    const filedDate = new Intl.DateTimeFormat('en-PH', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());
    const incidentDate = new Date(incidentForm.incidentDateTime);
    const incidentDateLabel = new Intl.DateTimeFormat('en-PH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(incidentDate);
    const newIncident = {
      id,
      type: incidentForm.category,
      summary: incidentForm.narrative.trim(),
      complainant: incidentForm.complainant.trim(),
      respondent: incidentForm.respondent.trim(),
      purok: incidentForm.purok,
      location: incidentForm.location.trim() || 'Not specified',
      dateFiled: filedDate,
      hearing: 'To be scheduled',
      status: 'Logged',
      narrative: `${incidentForm.narrative.trim()} Incident date and time: ${incidentDateLabel}. Complainant contact: ${incidentForm.contact.trim()}.`,
      luponOfficer: incidentForm.officer,
    };

    setCases((currentCases) => [newIncident, ...currentCases]);
    setActiveFilter('All');
    setSearch('');
    setExpandedCaseId(null);
    setSuccessMessage(`Incident logged successfully. Blotter ID: ${id}`);
    setIsIncidentModalOpen(false);
  }

  return (
    <section className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-teal-700">BarangayCare · I.H.E.L.P. Protection</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Incident Reporting
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Record and track barangay blotter concerns and conciliation proceedings.
          </p>
        </div>
        <span className="text-xs font-medium text-slate-500">Barangay Blotter · 2026</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Blotter Entries', value: counts.total, icon: 'cases', tone: 'slate' },
          { label: 'For Lupon Mediation', value: counts.lupon, icon: 'mediation', tone: 'blue' },
          {
            label: 'Pangkat Conciliation',
            value: counts.pangkat,
            icon: 'pangkat',
            tone: 'violet',
          },
          {
            label: 'Settled / CFA Issued',
            value: counts.settled,
            icon: 'settled',
            tone: 'teal',
          },
        ].map((counter) => {
          const iconTone = {
            slate: 'bg-slate-100 text-slate-700',
            blue: 'bg-blue-50 text-blue-700',
            violet: 'bg-violet-50 text-violet-700',
            teal: 'bg-teal-50 text-teal-700',
          }[counter.tone];
          return (
            <article
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm"
              key={counter.label}
            >
              <div>
                <p className="text-xs font-medium text-slate-500">{counter.label}</p>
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
              <span className="sr-only">Search blotter cases</span>
              <Icon
                name="search"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              />
              <input
                className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search case #, complainant, respondent, or purok"
                type="search"
                value={search}
              />
            </label>
            <button
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
              onClick={openIncidentModal}
              ref={incidentTriggerRef}
              type="button"
            >
              <Icon name="plus" className="h-[18px] w-[18px]" />
              Log New Incident
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by status">
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  aria-pressed={active}
                  className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? 'border-navy-700 bg-navy-700 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  type="button"
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {successMessage && (
          <div
            aria-live="polite"
            className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            role="status"
          >
            <span>{successMessage}</span>
            <button
              aria-label="Dismiss success message"
              className="shrink-0 rounded p-1 hover:bg-emerald-100"
              onClick={() => setSuccessMessage('')}
              type="button"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {isIncidentModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsIncidentModalOpen(false);
          }}
        >
          <section
            ref={incidentDialogRef}
            aria-labelledby="incident-modal-title"
            aria-describedby="incident-modal-description"
            aria-modal="true"
            className="max-h-[calc(100vh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100vh-3rem)]"
            role="dialog"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  Barangay Blotter
                </p>
                <h2 id="incident-modal-title" className="mt-1 text-lg font-bold text-slate-900">
                  Log New Incident
                </h2>
                <p className="mt-1 text-sm text-slate-500" id="incident-modal-description">
                  Enter the incident details to create a blotter record.
                </p>
              </div>
              <button
                aria-label="Close incident form"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                onClick={() => setIsIncidentModalOpen(false)}
                type="button"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            <form className="space-y-5 px-5 py-5 sm:px-7 sm:py-6" noValidate onSubmit={handleIncidentSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Incident Category <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.category ? 'incident-category-error' : undefined}
                    aria-invalid={Boolean(formErrors.category)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.category
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('category', event.target.value)}
                    ref={firstModalFieldRef}
                    required
                    value={incidentForm.category}
                  >
                    <option value="">Select category</option>
                    {incidentCategories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {formErrors.category && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="incident-category-error">
                      {formErrors.category}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Assigned Lupon / Desk Officer
                  <select
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    onChange={(event) => updateFormField('officer', event.target.value)}
                    value={incidentForm.officer}
                  >
                    {officers.map((officer) => (
                      <option key={officer} value={officer}>
                        {officer}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Complainant Full Name <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.complainant ? 'complainant-error' : undefined}
                    aria-invalid={Boolean(formErrors.complainant)}
                    autoComplete="name"
                    className={`mt-1.5 h-11 w-full rounded-lg border px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                      formErrors.complainant
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    minLength={3}
                    onChange={(event) => updateFormField('complainant', event.target.value)}
                    required
                    value={incidentForm.complainant}
                  />
                  {formErrors.complainant && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="complainant-error">
                      {formErrors.complainant}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Complainant Contact Number <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.contact ? 'contact-error' : 'contact-hint'}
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
                    value={incidentForm.contact}
                  />
                  {formErrors.contact ? (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="contact-error">
                      {formErrors.contact}
                    </span>
                  ) : (
                    <span className="mt-1 block text-xs font-normal text-slate-500" id="contact-hint">
                      11 digits, starting with 09
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Respondent Full Name <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.respondent ? 'respondent-error' : undefined}
                    aria-invalid={Boolean(formErrors.respondent)}
                    className={`mt-1.5 h-11 w-full rounded-lg border px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                      formErrors.respondent
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    minLength={3}
                    onChange={(event) => updateFormField('respondent', event.target.value)}
                    required
                    value={incidentForm.respondent}
                  />
                  {formErrors.respondent && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="respondent-error">
                      {formErrors.respondent}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Purok <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.purok ? 'purok-error' : undefined}
                    aria-invalid={Boolean(formErrors.purok)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.purok
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('purok', event.target.value)}
                    required
                    value={incidentForm.purok}
                  >
                    <option value="">Select purok</option>
                    {puroks.map((purok) => (
                      <option key={purok} value={purok}>
                        {purok}
                      </option>
                    ))}
                  </select>
                  {formErrors.purok && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="purok-error">
                      {formErrors.purok}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Specific Street / Landmark
                  <input
                    className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                    onChange={(event) => updateFormField('location', event.target.value)}
                    placeholder="Optional"
                    value={incidentForm.location}
                  />
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Date &amp; Time of Incident <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.incidentDateTime ? 'incident-datetime-error' : undefined}
                    aria-invalid={Boolean(formErrors.incidentDateTime)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none focus:ring-2 ${
                      formErrors.incidentDateTime
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('incidentDateTime', event.target.value)}
                    required
                    type="datetime-local"
                    value={incidentForm.incidentDateTime}
                  />
                  {formErrors.incidentDateTime && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="incident-datetime-error">
                      {formErrors.incidentDateTime}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  Incident Narrative / Summary <span className="text-rose-600">*</span>
                  <textarea
                    aria-describedby={formErrors.narrative ? 'narrative-error' : 'narrative-hint'}
                    aria-invalid={Boolean(formErrors.narrative)}
                    className={`mt-1.5 min-h-28 w-full resize-y rounded-lg border px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                      formErrors.narrative
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('narrative', event.target.value)}
                    minLength={15}
                    placeholder="Briefly describe what happened and any relevant details."
                    required
                    value={incidentForm.narrative}
                  />
                  {formErrors.narrative ? (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="narrative-error">
                      {formErrors.narrative}
                    </span>
                  ) : (
                    <span className="mt-1 block text-xs font-normal text-slate-500" id="narrative-hint">
                      Minimum 15 characters.
                    </span>
                  )}
                </label>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  className="h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
                  onClick={() => setIsIncidentModalOpen(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                  type="submit"
                >
                  <Icon name="plus" className="h-4 w-4" />
                  Save Blotter Entry
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <section
        aria-labelledby="blotter-heading"
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <h2 id="blotter-heading" className="text-base font-semibold text-slate-900">
              Barangay Blotter
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Sample entries · {filteredCases.length} of {cases.length} cases
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] divide-y divide-slate-100 text-left">
            <thead className="bg-slate-50/80">
              <tr>
                {[
                  'Blotter ID',
                  'Incident Type & Summary',
                  'Complainant vs. Respondent',
                  'Purok / Location',
                  'Date Filed & Hearing',
                  'Status',
                  'Details',
                ].map((heading) => (
                  <th
                    className="whitespace-nowrap px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 first:pl-5 last:pr-5"
                    key={heading}
                    scope="col"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCases.map((incident) => {
                const isExpanded = expandedCaseId === incident.id;
                return (
                  <Fragment key={incident.id}>
                    <tr className="align-top transition hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-4 py-4 pl-5 text-xs font-semibold text-navy-700">
                        {incident.id}
                      </td>
                      <td className="max-w-[240px] px-4 py-4">
                        <p className="text-sm font-semibold text-slate-800">{incident.type}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{incident.summary}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="text-xs font-medium text-slate-800">{incident.complainant}</p>
                        <p className="my-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">
                          vs.
                        </p>
                        <p className="text-xs text-slate-600">{incident.respondent}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="text-xs font-medium text-slate-700">{incident.purok}</p>
                        <p className="mt-1 text-xs text-slate-500">{incident.location}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="text-xs font-medium text-slate-700">{incident.dateFiled}</p>
                        <p className="mt-1 text-xs text-slate-500">{incident.hearing}</p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <StatusBadge status={incident.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 pr-5">
                        <button
                          aria-expanded={isExpanded}
                          aria-controls={`details-${incident.id}`}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                          onClick={() =>
                            setExpandedCaseId(isExpanded ? null : incident.id)
                          }
                          type="button"
                        >
                          {isExpanded ? 'Hide Details' : 'View Details'}
                          <Icon
                            name="chevron"
                            className={`h-3.5 w-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                          />
                        </button>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr id={`details-${incident.id}`}>
                        <td className="bg-slate-50/70 px-5 py-5" colSpan={7}>
                          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_260px]">
                            <div>
                              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                Incident Narrative
                              </h3>
                              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-700">
                                {incident.narrative}
                              </p>
                              <p className="mt-4 text-xs text-slate-500">
                                Assigned Lupon Officer:{' '}
                                <span className="font-semibold text-slate-700">
                                  {incident.luponOfficer}
                                </span>
                              </p>
                            </div>
                            <label className="text-xs font-semibold text-slate-600">
                              Update case status
                              <select
                                className="mt-2 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-800 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                                onChange={(event) => updateStatus(incident.id, event.target.value)}
                                value={incident.status}
                              >
                                {statuses.map((status) => (
                                  <option key={status} value={status}>
                                    {status}
                                  </option>
                                ))}
                              </select>
                            </label>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
              {filteredCases.length === 0 && (
                <tr>
                  <td className="px-5 py-12 text-center text-sm text-slate-500" colSpan={7}>
                    No blotter cases match your search and status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 px-5 py-3 text-[11px] leading-5 text-slate-500">
          Sample records use fictional names for demonstration. Handle actual blotter records in
          accordance with barangay privacy and case-handling procedures.
        </div>
      </section>
    </section>
  );
}
