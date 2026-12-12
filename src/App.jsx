import { useState } from 'react';
import Layout from './components/Layout';
import { LanguageProvider } from './context/LanguageContext';
import DashboardOverview from './pages/DashboardOverview';
import IncidentReporting from './pages/IncidentReporting';

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');

  function handleNavigationClick(event) {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest('button[data-page]');
    const page = button?.dataset.page;

    if (page) setActivePage(page);
  }

  return (
    <div onClickCapture={handleNavigationClick}>
      <Layout>
        {activePage === 'incidents' ? <IncidentReporting /> : <DashboardOverview />}
      </Layout>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
