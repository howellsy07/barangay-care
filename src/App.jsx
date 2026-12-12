import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import { LanguageProvider } from './context/LanguageContext';
import { RoleProvider, useRole } from './context/RoleContext';
import CommunityAssistance from './pages/CommunityAssistance';
import DashboardOverview from './pages/DashboardOverview';
import IncidentReporting from './pages/IncidentReporting';
import LoginPage from './pages/LoginPage';

function AppContent() {
  const { role, canAccess } = useRole();
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    if (!role || !canAccess(activePage)) setActivePage('dashboard');
  }, [activePage, canAccess, role]);

  if (!role) return <LoginPage />;

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'incidents' ? (
        <IncidentReporting />
      ) : activePage === 'assistance' ? (
        <CommunityAssistance />
      ) : (
        <DashboardOverview />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <RoleProvider>
        <AppContent />
      </RoleProvider>
    </LanguageProvider>
  );
}
