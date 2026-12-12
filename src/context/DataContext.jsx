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

function toAuditTimestamp(value) {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function createHistoryEntry(status, actor, timestamp = new Date().toISOString()) {
  return {
    status: status || 'Updated',
    actor: actor?.actor || actor?.name || 'BarangayCare System',
    role: actor?.role || 'system',
    timestamp,
  };
}

function readAuditedRecords(key, seedRecords) {
  return readRecords(key, seedRecords).map((record) => {
    if (Array.isArray(record.history) && record.history.length > 0) return record;
    return {
      ...record,
      history: [
        createHistoryEntry(
          record.status || 'Created',
          { actor: 'BarangayCare System', role: 'system' },
          toAuditTimestamp(record.createdAt || record.dateFiled || record.date),
        ),
      ],
    };
  });
}

function persistRecords(key, records) {
  try {
    window.localStorage.setItem(key, JSON.stringify(records));
  } catch (error) {
    console.error(`Unable to save BarangayCare data to localStorage key "${key}".`, error);
  }
}

function prependRecord(setRecords, record, actor) {
  const historyEntry = createHistoryEntry(record.status || 'Created', actor);
  setRecords((records) => [
    {
      ...record,
      history: [...(Array.isArray(record.history) ? record.history : []), historyEntry],
    },
    ...records,
  ]);
}

function patchRecord(setRecords, recordId, update, actor) {
  const historyEntry = createHistoryEntry('Updated', actor);
  setRecords((records) =>
    records.map((record) => {
      if (record.id !== recordId) return record;
      const changes = typeof update === 'function' ? update(record) : update;
      const updatedRecord = { ...record, ...changes };
      return {
        ...updatedRecord,
        history: [
          ...(Array.isArray(record.history) ? record.history : []),
          { ...historyEntry, status: updatedRecord.status || 'Updated' },
        ],
      };
    }),
  );
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [incidents, setIncidents] = useState(() =>
    readAuditedRecords(storageKeys.incidents, initialIncidents),
  );
  const [assistanceRequests, setAssistanceRequests] = useState(() =>
    readAuditedRecords(storageKeys.assistanceRequests, initialAssistanceRequests),
  );
  const [protectionCases, setProtectionCases] = useState(() =>
    readAuditedRecords(storageKeys.protectionCases, initialProtectionCases),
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
    (incident, actor) => prependRecord(setIncidents, incident, actor),
    [],
  );
  const updateIncidentStatus = useCallback((incidentId, status, actor) => {
    patchRecord(setIncidents, incidentId, { status }, actor);
  }, []);
  const addAssistanceRequest = useCallback(
    (request, actor) => prependRecord(setAssistanceRequests, request, actor),
    [],
  );
  const updateAssistanceStatus = useCallback((requestId, status, actor) => {
    patchRecord(setAssistanceRequests, requestId, { status }, actor);
  }, []);
  const addProtectionCase = useCallback(
    (caseRecord, actor) => prependRecord(setProtectionCases, caseRecord, actor),
    [],
  );
  const updateProtectionCase = useCallback((caseId, update, actor) => {
    patchRecord(setProtectionCases, caseId, update, actor);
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

    setIncidents(readAuditedRecords(storageKeys.incidents, initialIncidents));
    setAssistanceRequests(readAuditedRecords(storageKeys.assistanceRequests, initialAssistanceRequests));
    setProtectionCases(readAuditedRecords(storageKeys.protectionCases, initialProtectionCases));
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
