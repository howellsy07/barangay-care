import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const demoProfiles = {
  resident: {
    name: 'Maria Clara Santos',
    roleLabel: 'Resident (Purok 3)',
    roleLabelKey: 'role.residentLabel',
    badgeClass: 'border-emerald-100 bg-emerald-50 text-emerald-800',
    dotClass: 'bg-emerald-500',
  },
  staff: {
    name: 'Desk Officer Reyes',
    roleLabel: 'Barangay Desk Officer',
    roleLabelKey: 'role.staffLabel',
    badgeClass: 'border-blue-100 bg-blue-50 text-blue-800',
    dotClass: 'bg-blue-500',
  },
  protection: {
    name: 'Focal Person Mendoza',
    roleLabel: 'Protection Officer (VAWC/BCPC)',
    roleLabelKey: 'role.protectionLabel',
    badgeClass: 'border-purple-100 bg-purple-50 text-purple-800',
    dotClass: 'bg-purple-500',
  },
  admin: {
    name: 'Admin Santos',
    roleLabel: 'Barangay Secretary / System Admin',
    roleLabelKey: 'role.adminLabel',
    badgeClass: 'border-amber-100 bg-amber-50 text-amber-900',
    dotClass: 'bg-amber-500',
  },
};

export const barangayOptions = [
  'Barangay Marinig (Cabuyao)',
  'Barangay Sala (Cabuyao)',
  'Barangay Banlic (Cabuyao)',
];

const pageAccess = {
  dashboard: ['resident', 'staff', 'protection'],
  assistance: ['resident', 'staff', 'protection'],
  incidents: ['resident', 'staff', 'protection'],
  protection: ['staff', 'protection'],
  residents: ['staff', 'protection'],
  'system-admin': ['admin'],
};

export const demoAccounts = {
  'resident@barangaycare.ph': { password: 'resident123', role: 'resident' },
  'desk@barangaycare.ph': { password: 'desk123', role: 'staff' },
  'protection@barangaycare.ph': { password: 'protect123', role: 'protection' },
  'admin@barangaycare.ph': { password: 'admin123', role: 'admin' },
};

const staffPermissionKeys = [
  'canAccessAssistance',
  'canAccessIncidents',
  'canRecordProtectionIntake',
  'canAccessDirectory',
];
const demoStaffEmail = 'desk@barangaycare.ph';
const defaultStaffPermissions = {
  canAccessAssistance: true,
  canAccessIncidents: true,
  canRecordProtectionIntake: true,
  canAccessDirectory: true,
};
const storageKeys = {
  staffAccounts: 'barangaycare_staff_accounts_v1',
  staffPermissions: 'barangaycare_staff_permissions_v1',
  systemAuditLog: 'barangaycare_system_audit_v1',
};

function readStoredValue(key, fallback, isValid) {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    if (value === null) return fallback;
    const parsed = JSON.parse(value);
    if (isValid(parsed)) return parsed;
    console.error(`Ignoring invalid BarangayCare data in localStorage key "${key}".`);
  } catch (error) {
    console.error(`Unable to read BarangayCare data from localStorage key "${key}".`, error);
  }
  return fallback;
}

function persistStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save BarangayCare data to localStorage key "${key}".`, error);
  }
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isStaffAccountList(value) {
  return Array.isArray(value) && value.every(
    (account) =>
      isObject(account) &&
      typeof account.name === 'string' &&
      typeof account.email === 'string' &&
      typeof account.password === 'string' &&
      account.role === 'staff',
  );
}

function isAuditLog(value) {
  return Array.isArray(value) && value.every(
    (entry) =>
      isObject(entry) &&
      typeof entry.id === 'string' &&
      typeof entry.action === 'string' &&
      typeof entry.timestamp === 'string',
  );
}

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [role, setRoleState] = useState(null);
  const [userEmail, setUserEmail] = useState('');
  const [staffAccounts, setStaffAccounts] = useState(() =>
    readStoredValue(storageKeys.staffAccounts, [], isStaffAccountList),
  );
  const [staffPermissions, setStaffPermissions] = useState(() =>
    readStoredValue(
      storageKeys.staffPermissions,
      { [demoStaffEmail]: defaultStaffPermissions },
      isObject,
    ),
  );
  const [systemAuditLog, setSystemAuditLog] = useState(() =>
    readStoredValue(storageKeys.systemAuditLog, [], isAuditLog),
  );
  const [selectedBarangay, setSelectedBarangay] = useState(barangayOptions[0]);
  const appendSystemAudit = useCallback((action, target) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      action,
      target,
      actor: demoProfiles.admin.name,
      timestamp: new Date().toISOString(),
    };
    setSystemAuditLog((entries) => [entry, ...entries]);
  }, []);
  const customStaffAccount = staffAccounts.find((account) => account.email === userEmail);
  const currentUser = role
    ? role === 'staff' && customStaffAccount
      ? {
          ...demoProfiles.staff,
          name: customStaffAccount.name,
          roleLabel: customStaffAccount.title || demoProfiles.staff.roleLabel,
        }
      : demoProfiles[role]
    : null;
  const login = useCallback((email, password) => {
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const account =
      demoAccounts[normalizedEmail] ||
      staffAccounts.find((staffAccount) => staffAccount.email === normalizedEmail);
    if (!account || account.password !== password) return false;
    setRoleState(account.role);
    setUserEmail(normalizedEmail);
    return true;
  }, [staffAccounts]);
  const setRole = useCallback((nextRole) => {
    const roleEmail = Object.entries(demoAccounts).find(([, account]) => account.role === nextRole)?.[0] || '';
    setRoleState(nextRole);
    setUserEmail(roleEmail);
  }, []);
  const logout = useCallback(() => {
    setRoleState(null);
    setUserEmail('');
  }, []);
  const createStaffAccount = useCallback((accountDetails) => {
    const name = accountDetails.name.trim();
    const email = accountDetails.email.trim().toLowerCase();
    const password = accountDetails.password;
    if (!name || !email || !password) throw new Error('All staff account fields are required.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid email address.');
    if (demoAccounts[email] || staffAccounts.some((account) => account.email === email)) {
      throw new Error('An account with this email already exists.');
    }

    const account = { name, email, password, role: 'staff', title: demoProfiles.staff.roleLabel };
    setStaffAccounts((accounts) => [...accounts, account]);
    setStaffPermissions((permissions) => ({
      ...permissions,
      [email]: Object.fromEntries(staffPermissionKeys.map((key) => [key, false])),
    }));
    appendSystemAudit('Staff account created', email);
  }, [appendSystemAudit, staffAccounts]);
  const updateStaffPermission = useCallback((email, permission, enabled) => {
    if (!staffPermissionKeys.includes(permission)) {
      throw new Error(`Unknown staff permission "${permission}".`);
    }
    if (email === demoStaffEmail && !staffPermissions[email]) {
      setStaffPermissions((permissions) => ({ ...permissions, [email]: defaultStaffPermissions }));
    }
    setStaffPermissions((permissions) => ({
      ...permissions,
      [email]: {
        ...(email === demoStaffEmail ? defaultStaffPermissions : {}),
        ...(permissions[email] || {}),
        [permission]: enabled,
      },
    }));
    appendSystemAudit('Staff access updated', `${email} · ${permission}`);
  }, [appendSystemAudit, staffPermissions]);
  useEffect(() => persistStoredValue(storageKeys.staffAccounts, staffAccounts), [staffAccounts]);
  useEffect(() => persistStoredValue(storageKeys.staffPermissions, staffPermissions), [staffPermissions]);
  useEffect(() => persistStoredValue(storageKeys.systemAuditLog, systemAuditLog), [systemAuditLog]);
  const canAccess = useCallback(
    (page) => {
      if (!role || !pageAccess[page]?.includes(role)) return false;
      if (role !== 'staff') return true;
      const permissions = staffPermissions[userEmail] ||
        (userEmail === demoStaffEmail ? defaultStaffPermissions : {});
      if (page === 'assistance') return Boolean(permissions.canAccessAssistance);
      if (page === 'incidents') return Boolean(permissions.canAccessIncidents);
      if (page === 'protection') return Boolean(permissions.canRecordProtectionIntake);
      if (page === 'residents') return Boolean(permissions.canAccessDirectory);
      return true;
    },
    [role, staffPermissions, userEmail],
  );
  const contextValue = useMemo(
    () => ({
      role,
      setRole,
      currentUser,
      canAccess,
      login,
      logout,
      selectedBarangay,
      setSelectedBarangay,
      staffAccounts,
      staffPermissions,
      systemAuditLog,
      createStaffAccount,
      updateStaffPermission,
    }),
    [
      role,
      setRole,
      currentUser,
      canAccess,
      login,
      logout,
      selectedBarangay,
      staffAccounts,
      staffPermissions,
      systemAuditLog,
      createStaffAccount,
      updateStaffPermission,
    ],
  );

  return <RoleContext.Provider value={contextValue}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider.');
  }
  return context;
}
