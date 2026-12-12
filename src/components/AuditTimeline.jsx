import { useLanguage } from '../context/LanguageContext';

const statusTranslationKeys = {
  Pending: 'status.pending',
  Verified: 'assistance.statusVerified',
  Approved: 'assistance.statusApproved',
  Released: 'assistance.statusReleased',
  Declined: 'assistance.statusDeclined',
  Logged: 'status.logged',
  'Lupon Mediation': 'status.lupon',
  'Pangkat Conciliation': 'status.pangkat',
  Settled: 'status.settled',
  'CFA Issued': 'status.cfa',
  'Active Intake': 'protection.statusActiveIntake',
  'BPO Issued': 'protection.statusBpo',
  'Referred to CSWDO / PNP': 'protection.statusReferred',
  'Under Monitoring': 'protection.statusMonitoring',
  Closed: 'protection.statusClosed',
};

const roleTranslationKeys = {
  resident: 'role.resident',
  staff: 'role.staff',
  protection: 'role.protection',
  system: 'audit.system',
};

function formatTimestamp(timestamp, lang) {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return timestamp;
  return new Intl.DateTimeFormat(lang === 'tl' ? 'fil-PH' : 'en-PH', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export default function AuditTimeline({ history }) {
  const { lang, t } = useLanguage();
  const entries = Array.isArray(history) ? [...history].reverse() : [];

  if (entries.length === 0) return null;

  return (
    <section aria-labelledby="audit-timeline-heading" className="mt-6 border-t border-slate-300 pt-5">
      <h3 id="audit-timeline-heading" className="text-sm font-bold text-[#0F2942]">
        {t('audit.title')}
      </h3>
      <ol className="relative mt-4 space-y-4 border-l border-slate-300 pl-5">
        {entries.map((entry, index) => {
          const statusKey = statusTranslationKeys[entry.status];
          const actorRoleKey = roleTranslationKeys[entry.role] || 'audit.system';
          return (
            <li className="relative" key={`${entry.timestamp}-${index}`}>
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#0F2942] ring-1 ring-slate-400"
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  {statusKey ? t(statusKey) : entry.status}
                </p>
                <time
                  className="text-xs text-slate-700"
                  dateTime={entry.timestamp}
                >
                  {formatTimestamp(entry.timestamp, lang)}
                </time>
              </div>
              <p className="mt-0.5 text-xs text-slate-700">
                {t('audit.byActor', {
                  actor: entry.actor,
                  role: t(actorRoleKey),
                })}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
