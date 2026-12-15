import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import { demoProfiles, useRole } from '../context/RoleContext';
import { useLanguage } from '../context/LanguageContext';
import PageHeader from '../components/PageHeader';

const demoStaffEmail = 'desk@barangaycare.ph';
const defaultStaffPermissions = {
  canAccessAssistance: true,
  canAccessIncidents: true,
  canRecordProtectionIntake: true,
  canAccessDirectory: true,
};

const modules = [
  { permission: 'canAccessAssistance', labelKey: 'admin.assistanceDesk' },
  { permission: 'canAccessIncidents', labelKey: 'admin.incidentDesk' },
  { permission: 'canRecordProtectionIntake', labelKey: 'admin.protectionIntake' },
  { permission: 'canAccessDirectory', labelKey: 'admin.directoryDesk' },
];

function formatTimestamp(timestamp, lang) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return timestamp;
  return new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function recordAuditEvents(records, module, isRelevant) {
  return records.flatMap((record) =>
    (Array.isArray(record.history) ? record.history : [])
      .filter((entry) => isRelevant(entry.status))
      .map((entry, index) => ({
        id: `${module}-${record.id}-${entry.timestamp}-${index}`,
        kind: module === 'assistance' ? 'approval' : 'escalation',
        action: entry.status,
        record: record.id,
        actor: entry.actor || 'BarangayCare System',
        timestamp: entry.timestamp,
      })),
  );
}

export default function SystemAdmin() {
  const { lang, t } = useLanguage();
  const {
    staffAccounts: managedStaffAccounts,
    staffPermissions,
    systemAuditLog,
    createStaffAccount,
    updateStaffPermission,
  } = useRole();
  const {
    assistanceRequests,
    incidents,
    protectionCases,
    residents,
    resetDemoData,
  } = useData();
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [staffForm, setStaffForm] = useState({ name: '', email: '', password: '' });
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [backupError, setBackupError] = useState('');

  const staffAccounts = [
    {
      name: demoProfiles.staff.name,
      email: demoStaffEmail,
      title: demoProfiles.staff.roleLabel,
    },
    ...managedStaffAccounts.filter(
      (account) => account && account.email && account.name && account.email !== demoStaffEmail,
    ),
  ];

  const auditEvents = useMemo(() => {
    const roleEvents = systemAuditLog.map((entry) => ({
      ...entry,
      kind: 'roleUpdate',
      record: entry.target,
    }));
    const approvalEvents = recordAuditEvents(
      assistanceRequests,
      'assistance',
      (status) => ['Approved', 'Declined', 'Released'].includes(status),
    );
    const incidentEscalations = recordAuditEvents(
      incidents,
      'incident',
      (status) => ['Lupon Mediation', 'Pangkat Conciliation'].includes(status),
    );
    const protectionEscalations = recordAuditEvents(
      protectionCases,
      'protection',
      (status) => ['BPO Issued', 'Referred to CSWDO / PNP', 'Under Monitoring'].includes(status),
    );
    return [...roleEvents, ...approvalEvents, ...incidentEscalations, ...protectionEscalations]
      .sort((first, second) => new Date(second.timestamp) - new Date(first.timestamp))
      .slice(0, 100);
  }, [assistanceRequests, incidents, protectionCases, systemAuditLog]);

  function getPermissions(email) {
    return staffPermissions[email] ||
      (email === demoStaffEmail ? defaultStaffPermissions : {});
  }

  function handlePermissionChange(email, permission, enabled) {
    setNotice('');
    updateStaffPermission(email, permission, enabled);
  }

  function handleAddStaff(event) {
    event.preventDefault();
    setFormError('');
    setNotice('');
    try {
      createStaffAccount(staffForm);
      setStaffForm({ name: '', email: '', password: '' });
      setIsStaffModalOpen(false);
      setNotice(t('admin.staffCreated'));
    } catch (error) {
      setFormError(
        error.message.includes('already exists')
          ? t('admin.duplicateStaffEmail')
          : error.message.includes('valid email')
            ? t('admin.invalidStaffEmail')
            : t('admin.staffFieldsRequired'),
      );
    }
  }

  function downloadBackup() {
    setBackupError('');
    try {
      const backup = {
        version: 1,
        exportedAt: new Date().toISOString(),
        records: {
          assistanceRequests,
          incidents,
          protectionCases,
          residents,
        },
      };
      const file = new Blob([JSON.stringify(backup, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = `barangaycare-local-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Unable to create the BarangayCare local backup.', error);
      setBackupError(t('admin.backupError'));
    }
  }

  function handleResetData() {
    if (window.confirm(t('admin.resetConfirm'))) resetDemoData();
  }

  return (
    <section className="mx-auto max-w-[1440px] space-y-6">
      <PageHeader
        actionLabel={t('admin.addStaffAccount')}
        onAction={() => {
          setFormError('');
          setIsStaffModalOpen(true);
        }}
        subtitle={t('admin.pageIntro')}
        title={t('admin.pageTitle')}
      />

      <div className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" role="note">
        {t('protection.adminPrivacyNotice')}
      </div>

      <section aria-labelledby="staff-access-heading" className="bc-card overflow-hidden">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-300 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 id="staff-access-heading" className="text-base font-bold text-slate-900">
              {t('admin.staffAccessHeading')}
            </h2>
            <p className="mt-1 text-sm text-slate-700">{t('admin.staffAccessIntro')}</p>
          </div>
        </div>
        {notice && (
          <p aria-live="polite" className="mx-5 mt-4 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900" role="status">
            {notice}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="bc-table min-w-[900px]">
            <thead className="bg-slate-100">
              <tr>
                <th className="whitespace-nowrap px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-slate-800 first:pl-5" scope="col">
                  {t('admin.staffAccount')}
                </th>
                {modules.map((module) => (
                  <th className="px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wide text-slate-800" key={module.permission} scope="col">
                    {t(module.labelKey)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {staffAccounts.map((account) => (
                <tr className="border-t border-slate-200" key={account.email}>
                  <td className="px-4 py-3.5 pl-5">
                    <p className="text-sm font-bold text-slate-900">{account.name}</p>
                    <p className="mt-0.5 text-xs text-slate-700">{account.email}</p>
                  </td>
                  {modules.map((module) => (
                    <td className="px-4 py-3.5 text-center" key={module.permission}>
                      <input
                        aria-label={t('admin.permissionFor', {
                          module: t(module.labelKey),
                          staff: account.name,
                        })}
                        checked={Boolean(getPermissions(account.email)[module.permission])}
                        className="h-4 w-4 accent-[#0F2942] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
                        onChange={(event) =>
                          handlePermissionChange(account.email, module.permission, event.target.checked)
                        }
                        type="checkbox"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="local-store-heading" className="bc-card p-5">
        <h2 id="local-store-heading" className="text-base font-bold text-slate-900">
          {t('admin.localStoreHeading')}
        </h2>
        <p className="mt-1 text-sm text-slate-700">{t('admin.localStoreIntro')}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ['admin.assistanceRecords', assistanceRequests.length],
            ['admin.incidentRecords', incidents.length],
            ['admin.protectionRecords', protectionCases.length],
            ['admin.residentRecords', residents.length],
          ].map(([labelKey, count]) => (
            <article className="rounded-md border border-slate-300 bg-white p-4" key={labelKey}>
              <p className="text-sm font-bold text-slate-900">{t(labelKey)}</p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{count}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#0F2942] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#173A59] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
            onClick={downloadBackup}
            type="button"
          >
            {t('admin.downloadBackup')}
          </button>
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-400 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
            onClick={handleResetData}
            type="button"
          >
            {t('data.resetDemo')}
          </button>
        </div>
        {backupError && (
          <p aria-live="polite" className="mt-3 text-sm font-medium text-rose-800" role="alert">
            {backupError}
          </p>
        )}
      </section>

      <section aria-labelledby="system-audit-heading" className="bc-card overflow-hidden">
        <div className="border-b border-slate-300 px-5 py-4">
          <h2 id="system-audit-heading" className="text-base font-bold text-slate-900">
            {t('admin.systemAuditHeading')}
          </h2>
          <p className="mt-1 text-sm text-slate-700">{t('admin.systemAuditIntro')}</p>
        </div>
        {auditEvents.length === 0 ? (
          <p className="px-5 py-6 text-sm text-slate-700">{t('admin.auditEmpty')}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="bc-table min-w-[760px]">
              <thead className="bg-slate-100">
                <tr>
                  {['admin.auditTime', 'admin.auditEvent', 'admin.auditRecord', 'admin.auditActor'].map((key) => (
                    <th className="px-4 py-3 text-left text-[11px] font-bold uppercase tracking-wide text-slate-800 first:pl-5 last:pr-5" key={key} scope="col">
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {auditEvents.map((entry) => (
                  <tr className="border-t border-slate-200" key={entry.id}>
                    <td className="whitespace-nowrap px-4 py-3.5 pl-5 text-xs text-slate-700">
                      {formatTimestamp(entry.timestamp, lang)}
                    </td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-slate-900">
                      <span className="block">{t(`admin.audit${entry.kind[0].toUpperCase()}${entry.kind.slice(1)}`)}</span>
                      <span className="mt-0.5 block text-xs font-normal text-slate-700">{entry.action}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-700">{entry.record}</td>
                    <td className="px-4 py-3.5 text-xs text-slate-700">{entry.actor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {isStaffModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsStaffModalOpen(false);
          }}
        >
          <section
            aria-labelledby="add-staff-title"
            aria-modal="true"
            className="w-full max-w-lg rounded-lg border border-slate-300 bg-white"
            role="dialog"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-300 px-5 py-4">
              <h2 id="add-staff-title" className="text-lg font-bold text-slate-900">
                {t('admin.addStaffTitle')}
              </h2>
              <button
                aria-label={t('admin.closeModal')}
                className="rounded-md px-2 py-1 text-slate-700 hover:bg-slate-100"
                onClick={() => setIsStaffModalOpen(false)}
                type="button"
              >
                ×
              </button>
            </div>
            <form className="space-y-4 p-5" onSubmit={handleAddStaff}>
              <label className="block text-sm font-semibold text-slate-800">
                {t('admin.staffName')}
                <input
                  autoComplete="name"
                  className="mt-1.5 h-11 w-full rounded-md border border-slate-400 bg-white px-3 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
                  onChange={(event) => setStaffForm({ ...staffForm, name: event.target.value })}
                  required
                  value={staffForm.name}
                />
              </label>
              <label className="block text-sm font-semibold text-slate-800">
                {t('admin.staffEmail')}
                <input
                  autoComplete="email"
                  className="mt-1.5 h-11 w-full rounded-md border border-slate-400 bg-white px-3 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
                  onChange={(event) => setStaffForm({ ...staffForm, email: event.target.value })}
                  required
                  type="email"
                  value={staffForm.email}
                />
              </label>
              <label className="block text-sm font-semibold text-slate-800">
                {t('admin.staffPassword')}
                <input
                  autoComplete="new-password"
                  className="mt-1.5 h-11 w-full rounded-md border border-slate-400 bg-white px-3 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
                  onChange={(event) => setStaffForm({ ...staffForm, password: event.target.value })}
                  required
                  type="password"
                  value={staffForm.password}
                />
              </label>
              {formError && (
                <p aria-live="polite" className="text-sm font-medium text-rose-800" role="alert">
                  {formError}
                </p>
              )}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-300 pt-4 sm:flex-row sm:justify-end">
                <button
                  className="inline-flex h-11 items-center justify-center rounded-md border border-slate-400 px-4 text-sm font-semibold text-slate-800 hover:bg-slate-100"
                  onClick={() => setIsStaffModalOpen(false)}
                  type="button"
                >
                  {t('admin.cancel')}
                </button>
                <button
                  className="inline-flex h-11 items-center justify-center rounded-md bg-[#0F2942] px-4 text-sm font-semibold text-white hover:bg-[#173A59]"
                  type="submit"
                >
                  {t('admin.saveStaff')}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
