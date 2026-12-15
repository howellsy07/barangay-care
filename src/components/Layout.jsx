import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { demoProfiles, useRole } from '../context/RoleContext';
import logo from './barangaycare-logo.png';

const navigation = [
  { key: 'dashboard', labelKey: 'nav.dashboard', titleKey: 'title.dashboard', icon: 'dashboard' },
  { key: 'assistance', labelKey: 'nav.assistance', titleKey: 'title.assistance', icon: 'assistance' },
  { key: 'incidents', labelKey: 'nav.incidents', titleKey: 'title.incidents', icon: 'incident' },
  { key: 'protection', labelKey: 'nav.protection', titleKey: 'title.protection', icon: 'protection' },
  { key: 'residents', labelKey: 'nav.residents', titleKey: 'title.residents', icon: 'residents' },
  { key: 'system-admin', labelKey: 'nav.systemAdmin', titleKey: 'title.systemAdmin', icon: 'systemAdmin' },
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
    systemAdmin: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.6 2.8-.2-.1a1.7 1.7 0 0 0-1.9.3l-.2.1h-3.2l-.1-.2a1.7 1.7 0 0 0-1.5-1.1 1.7 1.7 0 0 0-1.5 1.1l-.1.2H6.3l-.2-.1a1.7 1.7 0 0 0-1.9-.3l-.2.1-1.6-2.8.1-.1a1.7 1.7 0 0 0 .3-1.9l-.1-.2v-3.2l.2-.1a1.7 1.7 0 0 0 1.1-1.5 1.7 1.7 0 0 0-1.1-1.5l-.2-.1V5.3l.1-.2a1.7 1.7 0 0 0 .3-1.9l-.1-.2 2.8-1.6.1.1a1.7 1.7 0 0 0 1.9.3l.2-.1h3.2l.1.2a1.7 1.7 0 0 0 1.5 1.1 1.7 1.7 0 0 0 1.5-1.1l.1-.2h3.2l.2.1a1.7 1.7 0 0 0 1.9.3l.2-.1 1.6 2.8-.1.1a1.7 1.7 0 0 0-.3 1.9l.1.2v3.2l-.2.1a1.7 1.7 0 0 0-1.1 1.5 1.7 1.7 0 0 0 1.1 1.5l.2.1V15Z" />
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

function SidebarContent({ activePage, navigationItems, onNavigate, collapsed, onCollapse, t }) {
  return (
    <>
      <div className={`flex h-[72px] items-center ${collapsed ? 'justify-center px-3' : 'gap-3 px-5'}`}>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/60 bg-white text-[#0F2942]">
          <img alt="BarangayCare Logo" className="h-10 w-10 object-contain shrink-0" src={logo} />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-base font-bold tracking-tight text-white">BarangayCare</p>
            <p className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-200">
              I.H.E.L.P. · CABUYAO
            </p>
          </div>
        )}
        {onCollapse && (
          <button
            aria-label={collapsed ? t('nav.expand') : t('nav.collapse')}
            className={`hidden rounded-md p-2 text-slate-200 transition hover:bg-white/10 hover:text-white lg:inline-flex ${
              collapsed ? 'absolute -right-3 top-6 rounded-full border border-white/40 bg-[#0F2942]' : 'ml-auto'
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
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-200">
            {t('nav.workspace')}
          </p>
        )}
        <nav aria-label={t('nav.mainNavigation')} className="space-y-1">
          {navigationItems.map(({ key, labelKey, icon }) => {
            const label = t(labelKey);
            const active = activePage === key;
            return (
              <button
                aria-current={active ? 'page' : undefined}
                aria-label={collapsed ? label : undefined}
                className={`group flex w-full items-center rounded-md px-3 py-2.5 text-left text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active
                        ? 'bg-white text-[#0F2942]'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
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
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#0F2942]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className={`mt-auto border-t border-white/25 py-4 ${collapsed ? 'px-2' : 'px-4'}`}>
        {!collapsed ? (
          <div className="rounded-md border border-white/25 bg-white/10 px-3 py-3">
            <p className="text-xs font-semibold text-white">{t('nav.city')}</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
              {t('nav.protectionPillar')}
            </p>
          </div>
        ) : (
          <div className="mx-auto h-2 w-2 rounded-full bg-white" title={t('nav.city')} />
        )}
      </div>
    </>
  );
}

export default function Layout({ children, activePage, onNavigate }) {
  const { lang, setLang, t } = useLanguage();
  const { role, setRole, currentUser, canAccess, logout, selectedBarangay } = useRole();
  const { resetDemoData } = useData();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const navigationItems = navigation
    .filter(({ key }) => canAccess(key))
    .map((item) =>
      role === 'resident' && item.key === 'dashboard'
        ? { ...item, labelKey: 'role.myPortal', titleKey: 'role.myPortal' }
        : item,
    );
  const activeTitle =
    role === 'resident' && activePage === 'dashboard'
      ? t('role.myPortal')
      : t(navigation.find((item) => item.key === activePage)?.titleKey || 'title.dashboard');

  function navigateTo(page) {
    onNavigate(page);
    setMobileDrawerOpen(false);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F5F9] text-slate-900">
      <div className="flex min-h-9 items-center justify-between gap-2 border-b border-white/20 bg-[#0F2942] px-3 py-1 text-[10px] font-medium text-white sm:px-6 sm:text-xs">
        <p className="min-w-0 flex-1 truncate">{t('tenant.masthead')}</p>
        <span
          aria-label={t('tenant.currentBarangay')}
          className="max-w-[44%] shrink-0 truncate rounded-sm border border-white/50 px-2 py-1 text-[10px] font-semibold sm:text-xs"
          title={selectedBarangay}
        >
          {selectedBarangay}
        </span>
      </div>
      <div className="flex flex-1">
      <aside
        className={`relative hidden shrink-0 flex-col bg-[#0F2942] transition-[width] duration-200 lg:flex ${
          sidebarCollapsed ? 'w-[76px]' : 'w-[280px]'
        }`}
      >
        <SidebarContent
          activePage={activePage}
          navigationItems={navigationItems}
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
          <aside className="relative flex h-full w-[280px] max-w-[85vw] flex-col border-r border-slate-500 bg-[#0F2942]">
            <button
              aria-label={t('nav.close')}
              className="absolute right-3 top-5 z-10 rounded-md p-2 text-slate-200 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              onClick={() => setMobileDrawerOpen(false)}
              type="button"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
            <SidebarContent
              activePage={activePage}
              navigationItems={navigationItems}
              onNavigate={navigateTo}
              collapsed={false}
              t={t}
            />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-10 flex h-[72px] shrink-0 items-center justify-between border-b border-slate-700 bg-[#0F2942] px-4 text-white sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-label={t('nav.open')}
              className="rounded-md p-2 text-white transition hover:bg-white/10 lg:hidden"
              onClick={() => setMobileDrawerOpen(true)}
              type="button"
            >
              <Icon name="menu" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white sm:text-base">
                {activeTitle}
              </p>
              <p className="hidden text-xs text-slate-200 sm:block">{t('nav.communityPortal')}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <div
              aria-label={t('language.label')}
              className="inline-flex items-center rounded-md border border-white/60 bg-[#0F2942] p-0.5"
              role="group"
            >
              <button
                aria-pressed={lang === 'en'}
                aria-label={t('language.switchToEnglish')}
                className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold transition ${
                  lang === 'en' ? 'bg-white text-[#0F2942]' : 'text-white hover:bg-white/10'
                }`}
                onClick={() => setLang('en')}
                type="button"
              >
                EN
              </button>
              <span aria-hidden="true" className="text-[10px] text-white/70">|</span>
              <button
                aria-pressed={lang === 'tl'}
                aria-label={t('language.switchToTagalog')}
                className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold transition ${
                  lang === 'tl' ? 'bg-white text-[#0F2942]' : 'text-white hover:bg-white/10'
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
                className="flex items-center gap-2 rounded-md p-1.5 text-left transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                onClick={() => setProfileMenuOpen((isOpen) => !isOpen)}
                type="button"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
                  <Icon name="user" className="h-[18px] w-[18px]" />
                </span>
                <span className="hidden sm:block">
                  <span className="block text-xs font-semibold text-white">{currentUser.name}</span>
                  <span className="block text-[11px] text-slate-200">{t(currentUser.roleLabelKey)}</span>
                </span>
                <Icon name="chevron" className="hidden h-3.5 w-3.5 rotate-90 text-slate-200 sm:block" />
              </button>
              {profileMenuOpen && (
                <div
                  className="absolute right-0 top-full mt-2 w-56 rounded-md border border-slate-300 bg-white p-2"
                  role="menu"
                >
                  <div className="border-b border-slate-300 px-3 py-2">
                    <p className="text-sm font-semibold text-slate-900">{t('role.switchAccount')}</p>
                    <p className="text-xs text-slate-700">{t('role.chooseAccount')}</p>
                  </div>
                  {Object.entries(demoProfiles).map(([accountRole, user]) => (
                    <button
                      aria-checked={role === accountRole}
                      className={`mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition ${
                        role === accountRole ? 'bg-slate-100' : 'hover:bg-slate-100'
                      }`}
                      key={accountRole}
                      onClick={() => {
                        setRole(accountRole);
                        setProfileMenuOpen(false);
                      }}
                      role="menuitemradio"
                      type="button"
                    >
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${user.badgeClass}`}>
                        {user.name.charAt(0)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-slate-900">
                          {t(`role.${accountRole}`)}
                        </span>
                        <span className="block truncate text-xs text-slate-700">{user.name}</span>
                      </span>
                      {role === accountRole && (
                        <span aria-hidden="true" className={`h-2 w-2 rounded-full ${user.dotClass}`} />
                      )}
                    </button>
                  ))}
                  <div className="mt-2 border-t border-slate-300 pt-2">
                    <button
                      className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
                      onClick={() => {
                        resetDemoData();
                        setProfileMenuOpen(false);
                      }}
                      role="menuitem"
                      type="button"
                    >
                      {t('data.resetDemo')}
                    </button>
                    <button
                      className="w-full rounded-md px-3 py-2 text-left text-sm font-semibold text-rose-800 transition hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
                      onClick={() => {
                        logout();
                        setProfileMenuOpen(false);
                      }}
                      role="menuitem"
                      type="button"
                    >
                      {t('role.logout')}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex flex-1 flex-col bg-[#F1F5F9]">
          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
          <footer
            aria-label={t('footer.heading')}
            className="mt-auto mx-0 mb-0 w-full rounded-none border-t-4 border-[#D97706] bg-[#0F2942] px-4 py-5 text-white sm:px-6 lg:px-8"
          >
            <div className="mx-auto max-w-[1440px]">
              <div className="flex flex-col justify-between gap-3 border-b border-white/30 pb-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold">{t('footer.heading')}</p>
                  <p className="mt-1 text-xs text-slate-200">{t('footer.tenantLabel')}</p>
                </div>
                <span className="w-fit rounded-sm border border-white bg-white px-3 py-1.5 text-xs font-bold text-[#0F2942]">
                  {selectedBarangay}
                </span>
              </div>
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wide text-white">
                    {t('footer.privacyTitle')}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-100">
                    {t('footer.privacyNotice')}
                  </p>
                </section>
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-wide text-white">
                    {t('footer.charterTitle')}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-100">
                    {t('footer.charterHotline')}
                  </p>
                </section>
              </div>
            </div>
          </footer>
        </main>
      </div>
      </div>
    </div>
  );
}
