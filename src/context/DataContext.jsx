import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  initialAssistanceRequests,
  initialIncidents,
  initialProtectionCases,
  initialResidents,
} from './demoData';

const storageKeys = {
  incidents: 'barangaycare_incidents_v1',
  assistanceRequests: 'barangaycare_assistance_v1',
  protectionCases: 'barangaycare_protection_v1',
  residents: 'barangaycare_residents_v1',
};

function cloneRecords(records) {
  return JSON.parse(JSON.stringify(records));
}

function readRecords(key, seedRecords) {
  if (typeof window === 'undefined') return cloneRecords(seedRecords);

  let serialized;
  try {
    serialized = window.localStorage.getItem(key);
  } catch (error) {
    console.error(`Unable to read BarangayCare data from localStorage key "${key}".`, error);
    return cloneRecords(seedRecords);
  }

  if (serialized === null) return cloneRecords(seedRecords);

  try {
    const records = JSON.parse(serialized);
    if (Array.isArray(records) && records.length > 0) return records;
    if (Array.isArray(records)) return cloneRecords(seedRecords);
    console.error(`Ignoring invalid BarangayCare data in localStorage key "${key}".`);
  } catch (error) {
    console.error(`Unable to parse BarangayCare data in localStorage key "${key}".`, error);
  }

  return cloneRecords(seedRecords);
}

function persistRecords(key, records) {
  try {
    window.localStorage.setItem(key, JSON.stringify(records));
  } catch (error) {
    console.error(`Unable to save BarangayCare data to localStorage key "${key}".`, error);
  }
}

function prependRecord(setRecords, record) {
  setRecords((records) => [record, ...records]);
}

function patchRecord(setRecords, recordId, update) {
  setRecords((records) =>
    records.map((record) => {
      if (record.id !== recordId) return record;
      return {
        ...record,
        ...(typeof update === 'function' ? update(record) : update),
      };
    }),
  );
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [incidents, setIncidents] = useState(() =>
    readRecords(storageKeys.incidents, initialIncidents),
  );
  const [assistanceRequests, setAssistanceRequests] = useState(() =>
    readRecords(storageKeys.assistanceRequests, initialAssistanceRequests),
  );
  const [protectionCases, setProtectionCases] = useState(() =>
    readRecords(storageKeys.protectionCases, initialProtectionCases),
  );
  const [residents, setResidents] = useState(() =>
    readRecords(storageKeys.residents, initialResidents),
  );

  useEffect(() => persistRecords(storageKeys.incidents, incidents), [incidents]);
  useEffect(
    () => persistRecords(storageKeys.assistanceRequests, assistanceRequests),
    [assistanceRequests],
  );
  useEffect(
    () => persistRecords(storageKeys.protectionCases, protectionCases),
    [protectionCases],
  );
  useEffect(() => persistRecords(storageKeys.residents, residents), [residents]);

  const addIncident = useCallback(
    (incident) => prependRecord(setIncidents, incident),
    [],
  );
  const updateIncidentStatus = useCallback((incidentId, status) => {
    patchRecord(setIncidents, incidentId, { status });
  }, []);
  const addAssistanceRequest = useCallback(
    (request) => prependRecord(setAssistanceRequests, request),
    [],
  );
  const updateAssistanceStatus = useCallback((requestId, status) => {
    patchRecord(setAssistanceRequests, requestId, { status });
  }, []);
  const addProtectionCase = useCallback(
    (caseRecord) => prependRecord(setProtectionCases, caseRecord),
    [],
  );
  const updateProtectionCase = useCallback((caseId, update) => {
    patchRecord(setProtectionCases, caseId, update);
  }, []);
  const addResident = useCallback(
    (resident) => prependRecord(setResidents, resident),
    [],
  );
  const resetDemoData = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        const keysToClear = Array.from({ length: window.localStorage.length }, (_, index) =>
          window.localStorage.key(index),
        ).filter((key) => key?.startsWith('barangaycare_'));
        keysToClear.forEach((key) => window.localStorage.removeItem(key));
      } catch (error) {
        console.error('Unable to clear BarangayCare localStorage data.', error);
      }
    }

    setIncidents(cloneRecords(initialIncidents));
    setAssistanceRequests(cloneRecords(initialAssistanceRequests));
    setProtectionCases(cloneRecords(initialProtectionCases));
    setResidents(cloneRecords(initialResidents));
  }, []);

  const contextValue = useMemo(
    () => ({
      incidents,
      addIncident,
      updateIncidentStatus,
      assistanceRequests,
      addAssistanceRequest,
      updateAssistanceStatus,
      protectionCases,
      addProtectionCase,
      updateProtectionCase,
      residents,
      addResident,
      resetDemoData,
    }),
    [
      incidents,
      addIncident,
      updateIncidentStatus,
      assistanceRequests,
      addAssistanceRequest,
      updateAssistanceStatus,
      protectionCases,
      addProtectionCase,
      updateProtectionCase,
      residents,
      addResident,
      resetDemoData,
    ],
  );

  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider.');
  }
  return context;
}
