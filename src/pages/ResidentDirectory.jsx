import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useRole } from '../context/RoleContext';

const purokFilters = ['All', ...Array.from({ length: 7 }, (_, index) => `Purok ${index + 1}`)];

const sectors = [
  { value: 'Senior Citizen', labelKey: 'directory.sectorSenior' },
  { value: 'PWD', labelKey: 'directory.sectorPwd' },
  { value: 'Solo Parent', labelKey: 'directory.sectorSoloParent' },
  { value: '4Ps / Indigent', labelKey: 'directory.sectorIndigent' },
];

const sectorFilters = [
  { value: 'All', labelKey: 'directory.filterAll' },
  ...sectors,
  { value: 'General Resident', labelKey: 'directory.sectorGeneral' },
];

const sexes = [
  { value: 'Female', labelKey: 'directory.sexFemale' },
  { value: 'Male', labelKey: 'directory.sexMale' },
  { value: 'Prefer not to say', labelKey: 'directory.sexPreferNot' },
];

const verificationLabels = {
  Verified: 'directory.verificationVerified',
  'Pending Verification': 'directory.verificationPending',
  'Not Applicable': 'directory.verificationNotApplicable',
};

const statusStyles = {
  Verified: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  'Pending Verification': 'bg-amber-50 text-amber-800 ring-amber-200',
  'Not Applicable': 'bg-slate-100 text-slate-600 ring-slate-200',
};

const initialResidents = [
  {
    id: 'RES-2026-104',
    name: 'Maria Clara Santos',
    age: 29,
    sex: 'Female',
    purok: 'Purok 3',
    householdNumber: 'HH-03-104',
    contact: '09171230001',
    sectors: [],
    residencyStatus: 'Verified',
    address: '22 Sampaguita Street, Purok 3',
    householdHead: 'Maria Clara Santos',
    householdMembers: 3,
    emergencyContactName: 'Jose Santos',
    emergencyContactNumber: '09171230002',
    voterStatus: 'Verified',
    indigencyStatus: 'Not Applicable',
    assistanceCount: 2,
    blotterCount: 1,
  },
  {
    id: 'RES-2026-103',
    name: 'Rogelio M. Cruz',
    age: 68,
    sex: 'Male',
    purok: 'Purok 1',
    householdNumber: 'HH-01-028',
    contact: '09171230003',
    sectors: ['Senior Citizen'],
    residencyStatus: 'Verified',
    address: '14 Maharlika Road, Purok 1',
    householdHead: 'Rogelio M. Cruz',
    householdMembers: 2,
    emergencyContactName: 'Elena Cruz',
    emergencyContactNumber: '09171230004',
    voterStatus: 'Verified',
    indigencyStatus: 'Verified',
    assistanceCount: 1,
    blotterCount: 0,
  },
  {
    id: 'RES-2026-102',
    name: 'Ana Marie Bautista',
    age: 38,
    sex: 'Female',
    purok: 'Purok 7',
    householdNumber: 'HH-07-116',
    contact: '09171230005',
    sectors: ['Solo Parent'],
    residencyStatus: 'Verified',
    address: '8 Ilaya Street, Purok 7',
    householdHead: 'Ana Marie Bautista',
    householdMembers: 4,
    emergencyContactName: 'Lourdes Bautista',
    emergencyContactNumber: '09171230006',
    voterStatus: 'Verified',
    indigencyStatus: 'Pending Verification',
    assistanceCount: 1,
    blotterCount: 0,
  },
  {
    id: 'RES-2026-101',
    name: 'Daniel Panganiban',
    age: 46,
    sex: 'Male',
    purok: 'Purok 4',
    householdNumber: 'HH-04-069',
    contact: '09171230007',
    sectors: ['PWD'],
    residencyStatus: 'Verified',
    address: '31 Acacia Road, Purok 4',
    householdHead: 'Daniel Panganiban',
    householdMembers: 2,
    emergencyContactName: 'Mila Panganiban',
    emergencyContactNumber: '09171230008',
    voterStatus: 'Pending Verification',
    indigencyStatus: 'Not Applicable',
    assistanceCount: 0,
    blotterCount: 1,
  },
  {
    id: 'RES-2026-100',
    name: 'Teresa Villanueva',
    age: 54,
    sex: 'Female',
    purok: 'Purok 6',
    householdNumber: 'HH-06-087',
    contact: '09171230009',
    sectors: ['4Ps / Indigent'],
    residencyStatus: 'Pending Verification',
    address: '5 Rizal Avenue, Purok 6',
    householdHead: 'Teresa Villanueva',
    householdMembers: 5,
    emergencyContactName: 'Ernesto Villanueva',
    emergencyContactNumber: '09171230010',
    voterStatus: 'Pending Verification',
    indigencyStatus: 'Pending Verification',
    assistanceCount: 2,
    blotterCount: 0,
  },
  {
    id: 'RES-2026-099',
    name: 'Liza Mae Ramos',
    age: 22,
    sex: 'Female',
    purok: 'Purok 2',
    householdNumber: 'HH-02-053',
    contact: '09171230011',
    sectors: [],
    residencyStatus: 'Pending Verification',
    address: '19 Sampaguita Lane, Purok 2',
    householdHead: 'Gloria Ramos',
    householdMembers: 4,
    emergencyContactName: 'Gloria Ramos',
    emergencyContactNumber: '09171230012',
    voterStatus: 'Pending Verification',
    indigencyStatus: 'Not Applicable',
    assistanceCount: 0,
    blotterCount: 0,
  },
  {
    id: 'RES-2026-098',
    name: 'Emmanuel de los Santos',
    age: 35,
    sex: 'Male',
    purok: 'Purok 5',
    householdNumber: 'HH-05-092',
    contact: '09171230013',
    sectors: ['PWD'],
    residencyStatus: 'Verified',
    address: '7 Maharlika Street, Purok 5',
    householdHead: 'Emmanuel de los Santos',
    householdMembers: 3,
    emergencyContactName: 'Rosa de los Santos',
    emergencyContactNumber: '09171230014',
    voterStatus: 'Verified',
    indigencyStatus: 'Pending Verification',
    assistanceCount: 1,
    blotterCount: 0,
  },
  {
    id: 'RES-2026-097',
    name: 'Nena Garcia',
    age: 72,
    sex: 'Female',
    purok: 'Purok 1',
    householdNumber: 'HH-01-027',
    contact: '09171230015',
    sectors: ['Senior Citizen', '4Ps / Indigent'],
    residencyStatus: 'Verified',
    address: '3 Acacia Road, Purok 1',
    householdHead: 'Nena Garcia',
    householdMembers: 2,
    emergencyContactName: 'Ramon Garcia',
    emergencyContactNumber: '09171230016',
    voterStatus: 'Verified',
    indigencyStatus: 'Verified',
    assistanceCount: 2,
    blotterCount: 0,
  },
];

function createInitialForm() {
  return {
    name: '',
    age: '',
    sex: '',
    purok: '',
    householdNumber: '',
    contact: '',
    sectors: [],
  };
}

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    residents: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    close: <path d="m18 6-12 12M6 6l12 12" />,
    plus: <path d="M12 5v14m-7-7h14" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-6h6v6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    phone: (
      <>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.72 2.04Z" />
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

function VerificationBadge({ status, t }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {t(verificationLabels[status])}
    </span>
  );
}

export default function ResidentDirectory() {
  const { t } = useLanguage();
  const { role } = useRole();
  const [residents, setResidents] = useState(initialResidents);
  const [search, setSearch] = useState('');
  const [purokFilter, setPurokFilter] = useState('All');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [selectedResidentId, setSelectedResidentId] = useState(null);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [residentForm, setResidentForm] = useState(createInitialForm);
  const [formErrors, setFormErrors] = useState({});
  const [successResidentId, setSuccessResidentId] = useState('');
  const registerTriggerRef = useRef(null);
  const registerDialogRef = useRef(null);
  const firstFormFieldRef = useRef(null);
  const profileDrawerRef = useRef(null);
  const drawerHeadingRef = useRef(null);
  const lastDrawerTriggerRef = useRef(null);

  const selectedResident = residents.find((resident) => resident.id === selectedResidentId);
  const addedResidents = residents.filter((resident) => resident.isNew);
  const initialHouseholds = new Set(
    initialResidents.map((resident) => resident.householdNumber),
  );
  const additionalHouseholds = new Set(
    addedResidents
      .map((resident) => resident.householdNumber)
      .filter((householdNumber) => !initialHouseholds.has(householdNumber)),
  ).size;
  const counters = [
    { key: 'directory.kpiResidents', value: (3420 + addedResidents.length).toLocaleString(), detail: 'directory.kpiResidentsDetail', tone: 'navy', icon: 'residents' },
    { key: 'directory.kpiHouseholds', value: (785 + additionalHouseholds).toLocaleString(), detail: 'directory.kpiHouseholdsDetail', tone: 'teal', icon: 'home' },
    {
      key: 'directory.kpiPriority',
      value: (
        412 +
        addedResidents.filter((resident) =>
          resident.sectors.some((sector) => ['Senior Citizen', 'PWD'].includes(sector)),
        ).length
      ).toLocaleString(),
      detail: 'directory.kpiPriorityDetail',
      tone: 'violet',
      icon: 'check',
    },
    {
      key: 'directory.kpiIndigent',
      value: (
        198 +
        addedResidents.filter((resident) => resident.sectors.includes('4Ps / Indigent')).length
      ).toLocaleString(),
      detail: 'directory.kpiIndigentDetail',
      tone: 'amber',
      icon: 'home',
    },
  ];

  const visibleResidents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return residents.filter((resident) => {
      const residentSectors = resident.sectors.length
        ? resident.sectors
        : ['General Resident'];
      const matchesPurok = purokFilter === 'All' || resident.purok === purokFilter;
      const matchesSector =
        sectorFilter === 'All' || residentSectors.includes(sectorFilter);
      const matchesSearch =
        !query ||
        [
          resident.id,
          resident.name,
          resident.householdNumber,
          resident.address,
        ].some((value) => value.toLowerCase().includes(query));
      return matchesPurok && matchesSector && matchesSearch;
    });
  }, [purokFilter, residents, search, sectorFilter]);

  useEffect(() => {
    if (!isRegisterModalOpen && !selectedResidentId) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const activeDialog = isRegisterModalOpen
      ? registerDialogRef.current
      : profileDrawerRef.current;
    if (isRegisterModalOpen) firstFormFieldRef.current?.focus();
    else drawerHeadingRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        if (isRegisterModalOpen) setIsRegisterModalOpen(false);
        else setSelectedResidentId(null);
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
      if (isRegisterModalOpen) registerTriggerRef.current?.focus();
      else lastDrawerTriggerRef.current?.focus();
    };
  }, [isRegisterModalOpen, selectedResidentId]);

  function sectorLabel(sector) {
    const sectorOption = sectors.find((item) => item.value === sector);
    return t(sectorOption?.labelKey ?? 'directory.sectorGeneral');
  }

  function openRegisterModal() {
    setResidentForm(createInitialForm());
    setFormErrors({});
    setIsRegisterModalOpen(true);
  }

  function updateFormField(field, value) {
    setResidentForm((currentForm) => ({ ...currentForm, [field]: value }));
    setFormErrors((currentErrors) => {
      if (!currentErrors[field]) return currentErrors;
      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function toggleSector(sector) {
    const nextSectors = residentForm.sectors.includes(sector)
      ? residentForm.sectors.filter((currentSector) => currentSector !== sector)
      : [...residentForm.sectors, sector];
    updateFormField('sectors', nextSectors);
  }

  function validateForm() {
    const errors = {};
    if (residentForm.name.trim().length < 3) errors.name = 'directory.validationName';
    const age = Number(residentForm.age);
    if (!residentForm.age || !Number.isInteger(age) || age < 0 || age > 120) {
      errors.age = 'directory.validationAge';
    }
    if (!residentForm.sex) errors.sex = 'directory.validationSex';
    if (!residentForm.purok) errors.purok = 'directory.validationPurok';
    if (!residentForm.householdNumber.trim()) {
      errors.householdNumber = 'directory.validationHousehold';
    }
    if (!/^09\d{9}$/.test(residentForm.contact.trim())) {
      errors.contact = 'directory.validationContact';
    }
    return errors;
  }

  function submitResident(event) {
    event.preventDefault();
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) {
      requestAnimationFrame(() => {
        registerDialogRef.current?.querySelector('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    const year = new Date().getFullYear();
    const maxSequence = residents.reduce((max, resident) => {
      const match = resident.id.match(/^RES-(\d{4})-(\d+)$/);
      return match && Number(match[1]) === year
        ? Math.max(max, Number(match[2]))
        : max;
    }, 0);
    const id = `RES-${year}-${String(maxSequence + 1).padStart(3, '0')}`;
    const name = residentForm.name.trim();
    const resident = {
      id,
      name,
      age: Number(residentForm.age),
      sex: residentForm.sex,
      purok: residentForm.purok,
      householdNumber: residentForm.householdNumber.trim(),
      contact: residentForm.contact.trim(),
      sectors: residentForm.sectors,
      residencyStatus: 'Pending Verification',
      address: `${residentForm.purok}, Cabuyao City`,
      householdHead: name,
      householdMembers: 1,
      emergencyContactName: name,
      emergencyContactNumber: residentForm.contact.trim(),
      voterStatus: 'Pending Verification',
      indigencyStatus: residentForm.sectors.includes('4Ps / Indigent')
        ? 'Pending Verification'
        : 'Not Applicable',
      assistanceCount: 0,
      blotterCount: 0,
      isNew: true,
    };

    setResidents((currentResidents) => [resident, ...currentResidents]);
    setPurokFilter('All');
    setSectorFilter('All');
    setSearch('');
    setSuccessResidentId(id);
    setIsRegisterModalOpen(false);
  }

  function residencySectors(resident) {
    return resident.sectors.length ? resident.sectors : ['General Resident'];
  }

  if (role !== 'staff' && role !== 'protection') return null;

  return (
    <Fragment>
      <section className="mx-auto max-w-[1440px] space-y-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-teal-700">{t('title.brandline')}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {t('title.residents')}
            </h1>
            <p className="mt-1 text-sm text-slate-500">{t('directory.intro')}</p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            {t(role === 'protection' ? 'role.protectionLabel' : 'role.staffLabel')}
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {counters.map((counter) => {
            const tone = {
              navy: 'bg-slate-100 text-navy-700',
              teal: 'bg-teal-50 text-teal-700',
              violet: 'bg-violet-50 text-violet-700',
              amber: 'bg-amber-50 text-amber-700',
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
                  <p className="mt-1 text-[11px] text-slate-500">{t(counter.detail)}</p>
                </div>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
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
                <span className="sr-only">{t('directory.searchLabel')}</span>
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <input
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={t('directory.searchPlaceholder')}
                  type="search"
                  value={search}
                />
              </label>
              <button
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                onClick={openRegisterModal}
                ref={registerTriggerRef}
                type="button"
              >
                <Icon name="plus" className="h-[18px] w-[18px]" />
                {t('directory.registerButton')}
              </button>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t('directory.filterPurok')}>
              {purokFilters.map((purok) => {
                const active = purokFilter === purok;
                return (
                  <button
                    aria-pressed={active}
                    className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                      active
                        ? 'border-navy-700 bg-navy-700 text-white'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                    key={purok}
                    onClick={() => setPurokFilter(purok)}
                    type="button"
                  >
                    {purok === 'All' ? t('directory.filterAll') : purok}
                  </button>
                );
              })}
            </div>

            <label className="flex items-center gap-3 text-xs font-medium text-slate-600 sm:max-w-sm">
              <span>{t('directory.filterSector')}</span>
              <select
                className="h-10 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                onChange={(event) => setSectorFilter(event.target.value)}
                value={sectorFilter}
              >
                {sectorFilters.map((sector) => (
                  <option key={sector.value} value={sector.value}>
                    {t(sector.labelKey)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {successResidentId && (
            <div
              aria-live="polite"
              className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              role="status"
            >
              <span>{t('directory.success', { id: successResidentId })}</span>
              <button
                aria-label={t('directory.dismissSuccess')}
                className="shrink-0 rounded p-1 hover:bg-emerald-100"
                onClick={() => setSuccessResidentId('')}
                type="button"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>

        <section
          aria-labelledby="resident-directory-heading"
          className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div>
              <h2 id="resident-directory-heading" className="text-base font-semibold text-slate-900">
                {t('directory.tableTitle')}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {t('directory.resultCount', {
                  shown: visibleResidents.length,
                  total: residents.length,
                })}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] divide-y divide-slate-100 text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  {[
                    'directory.residentId',
                    'directory.nameAgeSex',
                    'directory.purokHousehold',
                    'directory.contact',
                    'directory.sector',
                    'directory.residencyStatus',
                    'directory.profile',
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
                {visibleResidents.map((resident) => (
                  <tr className="align-top transition hover:bg-slate-50/70" key={resident.id}>
                    <td className="whitespace-nowrap px-4 py-4 pl-5 text-xs font-semibold text-navy-700">
                      {resident.id}
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-slate-800">{resident.name}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {t('directory.ageSex', {
                          age: resident.age,
                          sex: t(sexes.find((sex) => sex.value === resident.sex)?.labelKey),
                        })}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <p className="text-sm text-slate-700">{resident.purok}</p>
                      <p className="mt-1 text-xs text-slate-500">
                        {t('directory.householdShort', { number: resident.householdNumber })}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                      {resident.contact}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex max-w-[240px] flex-wrap gap-1.5">
                        {residencySectors(resident).map((sector) => (
                          <span
                            className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                              sector === 'Senior Citizen'
                                ? 'bg-violet-50 text-violet-800'
                                : sector === 'PWD'
                                  ? 'bg-blue-50 text-blue-800'
                                  : sector === 'Solo Parent'
                                    ? 'bg-teal-50 text-teal-800'
                                    : sector === '4Ps / Indigent'
                                      ? 'bg-amber-50 text-amber-800'
                                      : 'bg-slate-100 text-slate-700'
                            }`}
                            key={sector}
                          >
                            {sectorLabel(sector)}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <VerificationBadge status={resident.residencyStatus} t={t} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 pr-5">
                      <button
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        onClick={(event) => {
                          lastDrawerTriggerRef.current = event.currentTarget;
                          setSelectedResidentId(resident.id);
                        }}
                        type="button"
                      >
                        {t('directory.viewProfile')}
                        <Icon name="chevron" className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
                {visibleResidents.length === 0 && (
                  <tr>
                    <td className="px-5 py-12 text-center text-sm text-slate-500" colSpan={7}>
                      {t('directory.noResidents')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-100 px-5 py-3 text-[11px] leading-5 text-slate-500">
            {t('directory.sampleNote')}
          </div>
        </section>
      </section>

      {selectedResident && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-slate-950/50"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedResidentId(null);
          }}
        >
          <aside
            ref={profileDrawerRef}
            aria-labelledby="resident-profile-title"
            aria-modal="true"
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl"
            role="dialog"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {selectedResident.id}
                </p>
                <h2
                  className="mt-1 text-lg font-bold text-slate-900"
                  id="resident-profile-title"
                  ref={drawerHeadingRef}
                  tabIndex={-1}
                >
                  {selectedResident.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {t('directory.ageSex', {
                    age: selectedResident.age,
                    sex: t(sexes.find((sex) => sex.value === selectedResident.sex)?.labelKey),
                  })}
                </p>
              </div>
              <button
                aria-label={t('directory.closeProfile')}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                onClick={() => setSelectedResidentId(null)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="space-y-5 px-5 py-5 sm:px-7">
              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('directory.householdDetails')}
                </h3>
                <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500">{t('directory.householdNumber')}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">
                      {selectedResident.householdNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t('directory.householdHead')}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">
                      {selectedResident.householdHead}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t('directory.householdMembers')}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">
                      {t('directory.memberCount', { count: selectedResident.householdMembers })}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">{t('directory.purok')}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">
                      {selectedResident.purok}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">{t('directory.fullAddress')}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800">
                      {selectedResident.address}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('directory.contactDetails')}
                </h3>
                <div className="mt-3 space-y-3">
                  <div className="flex items-start gap-3">
                    <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div>
                      <p className="text-xs text-slate-500">{t('directory.primaryContact')}</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">{selectedResident.contact}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                    <div>
                      <p className="text-xs text-slate-500">{t('directory.emergencyContact')}</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {selectedResident.emergencyContactName} · {selectedResident.emergencyContactNumber}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('directory.verificationDetails')}
                </h3>
                <dl className="mt-3 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-sm text-slate-600">{t('directory.residencyStatus')}</dt>
                    <dd><VerificationBadge status={selectedResident.residencyStatus} t={t} /></dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-sm text-slate-600">{t('directory.voterStatus')}</dt>
                    <dd><VerificationBadge status={selectedResident.voterStatus} t={t} /></dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <dt className="text-sm text-slate-600">{t('directory.indigencyStatus')}</dt>
                    <dd><VerificationBadge status={selectedResident.indigencyStatus} t={t} /></dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {t('directory.quickReferences')}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-teal-50 p-3">
                    <p className="text-xs text-teal-800">{t('directory.assistanceRequests')}</p>
                    <p className="mt-1 text-xl font-bold text-teal-950">
                      {selectedResident.assistanceCount}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-100 p-3">
                    <p className="text-xs text-slate-700">{t('directory.blotterInvolvements')}</p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {selectedResident.blotterCount}
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </aside>
        </div>
      )}

      {isRegisterModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsRegisterModalOpen(false);
          }}
        >
          <section
            ref={registerDialogRef}
            aria-labelledby="resident-register-title"
            aria-describedby="resident-register-description"
            aria-modal="true"
            className="max-h-[calc(100vh-1.5rem)] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-h-[calc(100vh-3rem)]"
            role="dialog"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                  {t('title.brandline')}
                </p>
                <h2 id="resident-register-title" className="mt-1 text-lg font-bold text-slate-900">
                  {t('directory.registerTitle')}
                </h2>
                <p id="resident-register-description" className="mt-1 text-sm text-slate-500">
                  {t('directory.registerDescription')}
                </p>
              </div>
              <button
                aria-label={t('directory.closeRegister')}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
                onClick={() => setIsRegisterModalOpen(false)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>

            <form className="space-y-5 px-5 py-5 sm:px-7 sm:py-6" noValidate onSubmit={submitResident}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  {t('directory.formName')} <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.name ? 'resident-name-error' : undefined}
                    aria-invalid={Boolean(formErrors.name)}
                    autoComplete="name"
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none focus:ring-2 ${
                      formErrors.name
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    minLength={3}
                    onChange={(event) => updateFormField('name', event.target.value)}
                    ref={firstFormFieldRef}
                    required
                    value={residentForm.name}
                  />
                  {formErrors.name && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="resident-name-error">
                      {t(formErrors.name)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('directory.formAge')} <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.age ? 'resident-age-error' : undefined}
                    aria-invalid={Boolean(formErrors.age)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none focus:ring-2 ${
                      formErrors.age
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    max="120"
                    min="0"
                    onChange={(event) => updateFormField('age', event.target.value)}
                    required
                    step="1"
                    type="number"
                    value={residentForm.age}
                  />
                  {formErrors.age && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="resident-age-error">
                      {t(formErrors.age)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('directory.formSex')} <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.sex ? 'resident-sex-error' : undefined}
                    aria-invalid={Boolean(formErrors.sex)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.sex
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('sex', event.target.value)}
                    required
                    value={residentForm.sex}
                  >
                    <option value="">{t('directory.selectSex')}</option>
                    {sexes.map((sex) => (
                      <option key={sex.value} value={sex.value}>{t(sex.labelKey)}</option>
                    ))}
                  </select>
                  {formErrors.sex && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="resident-sex-error">
                      {t(formErrors.sex)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('directory.formPurok')} <span className="text-rose-600">*</span>
                  <select
                    aria-describedby={formErrors.purok ? 'resident-purok-error' : undefined}
                    aria-invalid={Boolean(formErrors.purok)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 ${
                      formErrors.purok
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 text-slate-800 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('purok', event.target.value)}
                    required
                    value={residentForm.purok}
                  >
                    <option value="">{t('directory.selectPurok')}</option>
                    {purokFilters.filter((purok) => purok !== 'All').map((purok) => (
                      <option key={purok} value={purok}>{purok}</option>
                    ))}
                  </select>
                  {formErrors.purok && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="resident-purok-error">
                      {t(formErrors.purok)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700">
                  {t('directory.formHousehold')} <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.householdNumber ? 'resident-household-error' : undefined}
                    aria-invalid={Boolean(formErrors.householdNumber)}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:ring-2 ${
                      formErrors.householdNumber
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100'
                        : 'border-slate-300 focus:border-teal-600 focus:ring-teal-100'
                    }`}
                    onChange={(event) => updateFormField('householdNumber', event.target.value)}
                    placeholder={t('directory.householdPlaceholder')}
                    required
                    value={residentForm.householdNumber}
                  />
                  {formErrors.householdNumber && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="resident-household-error">
                      {t(formErrors.householdNumber)}
                    </span>
                  )}
                </label>

                <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                  {t('directory.formContact')} <span className="text-rose-600">*</span>
                  <input
                    aria-describedby={formErrors.contact ? 'resident-contact-error' : 'resident-contact-hint'}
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
                    value={residentForm.contact}
                  />
                  <span className="mt-1 block text-xs font-normal text-slate-500" id="resident-contact-hint">
                    {t('directory.contactHint')}
                  </span>
                  {formErrors.contact && (
                    <span className="mt-1 block text-xs font-normal text-rose-700" id="resident-contact-error">
                      {t(formErrors.contact)}
                    </span>
                  )}
                </label>

                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-medium text-slate-700">
                    {t('directory.formSectors')}
                  </legend>
                  <p className="mt-1 text-xs text-slate-500">{t('directory.formSectorsHint')}</p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {sectors.map((sector) => {
                      const checked = residentForm.sectors.includes(sector.value);
                      return (
                        <label
                          className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-sm transition ${
                            checked
                              ? 'border-teal-300 bg-teal-50 text-slate-800'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          key={sector.value}
                        >
                          <input
                            checked={checked}
                            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-teal-700 focus:ring-teal-600"
                            onChange={() => toggleSector(sector.value)}
                            type="checkbox"
                          />
                          <span>{t(sector.labelKey)}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
              <div className="sticky bottom-0 flex flex-col-reverse gap-3 border-t border-slate-100 bg-white pt-4 sm:flex-row sm:justify-end">
                <button
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                  onClick={() => setIsRegisterModalOpen(false)}
                  type="button"
                >
                  {t('directory.cancel')}
                </button>
                <button
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-navy-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                  type="submit"
                >
                  {t('directory.submit')}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </Fragment>
  );
}
