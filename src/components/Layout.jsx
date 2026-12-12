import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const navigation = [
  { key: 'dashboard', labelKey: 'nav.dashboard', titleKey: 'title.dashboard', icon: 'dashboard' },
  { key: 'assistance', labelKey: 'nav.assistance', titleKey: 'title.assistance', icon: 'assistance' },
  { key: 'incidents', labelKey: 'nav.incidents', titleKey: 'title.incidents', icon: 'incident' },
  { key: 'protection', labelKey: 'nav.protection', titleKey: 'title.protection', icon: 'protection' },
  { key: 'residents', labelKey: 'nav.residents', titleKey: 'title.residents', icon: 'residents' },
];

function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </>
    ),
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
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    chevron: <path d="m9 18 6-6-6-6" />,
    close: <path d="m18 6-12 12M6 6l12 12" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M5 21a7 7 0 0 1 14 0" />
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

function SidebarContent({ activePage, onNavigate, collapsed, onCollapse, t }) {
  return (
    <>
      <div className={`flex h-[72px] items-center ${collapsed ? 'justify-center px-3' : 'gap-3 px-5'}`}>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500 text-white">
          <Icon name="protection" className="h-6 w-6" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-base font-bold tracking-tight text-white">BarangayCare</p>
            <p className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-400">
              I.H.E.L.P. · CABUYAO
            </p>
          </div>
        )}
        {onCollapse && (
          <button
            aria-label={collapsed ? t('nav.expand') : t('nav.collapse')}
            className={`hidden rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white lg:inline-flex ${
              collapsed ? 'absolute -right-3 top-6 rounded-full border border-slate-700 bg-navy-800' : 'ml-auto'
            }`}
            onClick={() => onCollapse(!collapsed)}
            type="button"
          >
            <Icon name="chevron" className={`h-4 w-4 transition-transform ${collapsed ? '' : 'rotate-180'}`} />
          </button>
        )}
      </div>

      <div className="px-3 pt-7">
        {!collapsed && (
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
            {t('nav.workspace')}
          </p>
        )}
        <nav aria-label={t('nav.mainNavigation')} className="space-y-1">
          {navigation.map(({ key, labelKey, icon }) => {
            const label = t(labelKey);
            const active = activePage === key;
            return (
              <button
                aria-current={active ? 'page' : undefined}
                aria-label={collapsed ? label : undefined}
                className={`group flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                  active
                    ? 'bg-teal-500/15 text-teal-300'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
                } ${collapsed ? 'justify-center' : 'gap-3'}`}
                data-page={key}
                key={key}
                onClick={() => onNavigate(key)}
                title={collapsed ? label : undefined}
                type="button"
              >
                <Icon name={icon} className="h-[18px] w-[18px] shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}
                {!collapsed && active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-300" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className={`mt-auto border-t border-slate-800 py-4 ${collapsed ? 'px-2' : 'px-4'}`}>
        {!collapsed ? (
          <div className="rounded-lg bg-slate-800/70 px-3 py-3">
            <p className="text-xs font-semibold text-slate-200">{t('nav.city')}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
              {t('nav.protectionPillar')}
            </p>
          </div>
        ) : (
          <div className="mx-auto h-2 w-2 rounded-full bg-teal-400" title={t('nav.city')} />
        )}
      </div>
    </>
  );
}

export default function Layout({ children }) {
  const { lang, setLang, t } = useLanguage();
  const [activePage, setActivePage] = useState(navigation[0].key);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  function navigateTo(page) {
    setActivePage(page);
    setMobileDrawerOpen(false);
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800">
      <aside
        className={`relative hidden shrink-0 flex-col bg-navy-800 transition-[width] duration-200 lg:flex ${
          sidebarCollapsed ? 'w-[76px]' : 'w-[260px]'
        }`}
      >
        <SidebarContent
          activePage={activePage}
          collapsed={sidebarCollapsed}
          onCollapse={setSidebarCollapsed}
          onNavigate={navigateTo}
          t={t}
        />
      </aside>

      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            aria-label={t('nav.close')}
            className="absolute inset-0 bg-slate-950/50"
            onClick={() => setMobileDrawerOpen(false)}
            type="button"
          />
          <aside className="relative flex h-full w-[280px] max-w-[85vw] flex-col bg-navy-800 shadow-2xl">
            <button
              aria-label={t('nav.close')}
              className="absolute right-3 top-5 z-10 rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              onClick={() => setMobileDrawerOpen(false)}
              type="button"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
            <SidebarContent
              activePage={activePage}
              onNavigate={navigateTo}
              collapsed={false}
              t={t}
            />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-10 flex h-[72px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-label={t('nav.open')}
              className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
              onClick={() => setMobileDrawerOpen(true)}
              type="button"
            >
              <Icon name="menu" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                {t(navigation.find((item) => item.key === activePage)?.titleKey || 'title.dashboard')}
              </p>
              <p className="hidden text-xs text-slate-500 sm:block">{t('nav.communityPortal')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <span className="hidden items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-800 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              {t('nav.role')}
            </span>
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
            <div className="relative">
              <button
                aria-expanded={profileMenuOpen}
                aria-haspopup="menu"
                aria-label={t('nav.profile')}
                className="flex items-center gap-2 rounded-lg p-1.5 text-left transition hover:bg-slate-100"
                onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
                type="button"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                  <Icon name="user" className="h-[18px] w-[18px]" />
                </span>
                <span className="hidden sm:block">
                  <span className="block text-xs font-semibold text-slate-800">{t('nav.deskOfficer')}</span>
                  <span className="block text-[11px] text-slate-500">{t('nav.staff')}</span>
                </span>
                <Icon name="chevron" className="hidden h-3.5 w-3.5 rotate-90 text-slate-400 sm:block" />
              </button>
              {profileMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-slate-200 bg-white p-2 shadow-lg"
                  role="menu"
                >
                  <div className="border-b border-slate-100 px-3 py-2">
                    <p className="text-sm font-semibold text-slate-800">{t('nav.deskOfficer')}</p>
                    <p className="text-xs text-slate-500">{t('nav.staff')}</p>
                  </div>
                  <button
                    className="mt-1 w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                    onClick={() => setProfileMenuOpen(false)}
                    role="menuitem"
                    type="button"
                  >
                    {t('nav.profileSettings')}
                  </button>
                  <button
                    className="w-full rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                    onClick={() => setProfileMenuOpen(false)}
                    role="menuitem"
                    type="button"
                  >
                    {t('nav.signOut')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
