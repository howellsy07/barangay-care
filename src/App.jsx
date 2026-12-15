import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import { DataProvider } from './context/DataContext';
import { LanguageProvider } from './context/LanguageContext';
import { RoleProvider, useRole } from './context/RoleContext';
import CommunityAssistance from './pages/CommunityAssistance';
import DashboardOverview from './pages/DashboardOverview';
import IncidentReporting from './pages/IncidentReporting';
import LoginPage from './pages/LoginPage';
import ProtectionRecords from './pages/ProtectionRecords';
import ResidentDirectory from './pages/ResidentDirectory';
import SystemAdmin from './pages/SystemAdmin';

function AppContent() {
  const { role, canAccess } = useRole();
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    if (!role) {
      setActivePage('dashboard');
    } else if (!canAccess(activePage)) {
      setActivePage(role === 'admin' ? 'system-admin' : 'dashboard');
    }
  }, [activePage, canAccess, role]);

  if (!role) return <LoginPage />;

  const pageToRender = canAccess(activePage)
    ? activePage
    : role === 'admin'
      ? 'system-admin'
      : 'dashboard';

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {pageToRender === 'residents' ? (
        <ResidentDirectory />
      ) : pageToRender === 'system-admin' ? (
        <SystemAdmin />
      ) : pageToRender === 'protection' ? (
        <ProtectionRecords />
      ) : pageToRender === 'incidents' ? (
        <IncidentReporting />
      ) : pageToRender === 'assistance' ? (
        <CommunityAssistance />
      ) : (
        <DashboardOverview onNavigate={setActivePage} />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <DataProvider>
      <LanguageProvider>
        <RoleProvider>
          <AppContent />
        </RoleProvider>
      </LanguageProvider>
    </DataProvider>
  );
}
