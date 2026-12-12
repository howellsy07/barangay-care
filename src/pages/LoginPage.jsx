import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { demoAccounts, useRole } from '../context/RoleContext';

function ShieldIcon({ className = 'h-7 w-7' }) {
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
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function EyeIcon({ visible }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {visible ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
          <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c5 0 9 5 9 7a10.5 10.5 0 0 1-3.1 4.2" />
          <path d="M6.2 6.2C3.9 7.7 2 10.4 2 12c0 2 4 7 10 7a10 10 0 0 0 3-.5" />
        </>
      ) : (
        <>
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

export default function LoginPage() {
  const { lang, setLang, t } = useLanguage();
  const { login } = useRole();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorKey, setErrorKey] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setErrorKey('');

    if (!email.trim() || !password) {
      setErrorKey('login.errorRequired');
      return;
    }

    if (!login(email, password)) {
      setErrorKey('login.errorInvalid');
    }
  }

  function fillDemoAccount(accountEmail, accountPassword) {
    setEmail(accountEmail);
    setPassword(accountPassword);
    setErrorKey('');
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 sm:px-6">
      <section className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
        <div className="flex justify-end px-6 pt-5">
          <div
            aria-label={t('language.label')}
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5"
            role="group"
          >
            <button
              aria-pressed={lang === 'en'}
              aria-label={t('language.switchToEnglish')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                lang === 'en' ? 'bg-white text-navy-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
              onClick={() => setLang('en')}
              type="button"
            >
              EN
            </button>
            <span aria-hidden="true" className="text-[10px] text-slate-300">|</span>
            <button
              aria-pressed={lang === 'tl'}
              aria-label={t('language.switchToTagalog')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                lang === 'tl' ? 'bg-white text-navy-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
              onClick={() => setLang('tl')}
              type="button"
            >
              TL
            </button>
          </div>
        </div>

        <div className="px-6 pb-7 pt-2 sm:px-8">
          <header className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-700 text-white shadow-sm">
              <ShieldIcon />
            </div>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              BarangayCare
            </h1>
            <p className="mt-1 text-sm font-medium text-teal-700">{t('login.subtitle')}</p>
            <p className="mt-5 text-lg font-semibold text-slate-900">{t('login.welcome')}</p>
            <p className="mt-1 text-sm leading-5 text-slate-500">{t('login.instructions')}</p>
          </header>

          <form className="mt-6 space-y-4" noValidate onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700">
              {t('login.email')}
              <input
                autoComplete="username"
                className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrorKey('');
                }}
                placeholder={t('login.emailPlaceholder')}
                required
                type="email"
                value={email}
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              {t('login.password')}
              <span className="relative mt-1.5 block">
                <input
                  autoComplete="current-password"
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 pr-12 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setErrorKey('');
                  }}
                  placeholder={t('login.passwordPlaceholder')}
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                />
                <button
                  aria-label={t(showPassword ? 'login.hidePassword' : 'login.showPassword')}
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 inline-flex items-center justify-center px-3 text-slate-500 transition hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </span>
            </label>

            {errorKey && (
              <p
                aria-live="polite"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-800"
                role="alert"
              >
                {t(errorKey)}
              </p>
            )}

            <button
              className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-navy-700 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
              type="submit"
            >
              {t('login.submit')}
            </button>
          </form>

          <section aria-labelledby="demo-accounts-heading" className="mt-6 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between gap-2">
              <h2 id="demo-accounts-heading" className="text-sm font-semibold text-slate-800">
                {t('login.quickAccounts')}
              </h2>
              <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-teal-800">
                {t('login.oneClickFill')}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-5 text-slate-500">{t('login.demoHint')}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {Object.entries(demoAccounts).map(([accountEmail, account]) => (
                <button
                  className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-1"
                  key={account.role}
                  onClick={() => fillDemoAccount(accountEmail, account.password)}
                  type="button"
                >
                  {t(`role.${account.role}`)}
                </button>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
