import { useState } from 'react';
import Layout from './components/Layout';
import DashboardOverview from './pages/DashboardOverview';
import IncidentReporting from './pages/IncidentReporting';

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard Overview');

  function handleNavigationClick(event) {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest('button');
    const label =
      button?.getAttribute('aria-label') ||
      button?.getAttribute('title') ||
      button?.textContent?.trim();

    if (label === 'Dashboard Overview' || label === 'Incident Reporting') {
      setActivePage(label);
    }
  }

  return (
    <div onClickCapture={handleNavigationClick}>
      <Layout>
        {activePage === 'Incident Reporting' ? <IncidentReporting /> : <DashboardOverview />}
      </Layout>
    </div>
  );
}
