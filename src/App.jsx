import { useEffect, useState } from 'react';
import Layout from './components/Layout';
import { LanguageProvider } from './context/LanguageContext';
import { RoleProvider, useRole } from './context/RoleContext';
import DashboardOverview from './pages/DashboardOverview';
import IncidentReporting from './pages/IncidentReporting';

function AppContent() {
  const { canAccess } = useRole();
  const [activePage, setActivePage] = useState('dashboard');

  useEffect(() => {
    if (!canAccess(activePage)) setActivePage('dashboard');
  }, [activePage, canAccess]);

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {activePage === 'incidents' ? <IncidentReporting /> : <DashboardOverview />}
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
