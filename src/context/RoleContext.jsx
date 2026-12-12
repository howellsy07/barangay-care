import { createContext, useCallback, useContext, useMemo, useState } from 'react';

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
};

export const demoAccounts = {
  'resident@barangaycare.ph': { password: 'resident123', role: 'resident' },
  'desk@barangaycare.ph': { password: 'desk123', role: 'staff' },
  'protection@barangaycare.ph': { password: 'protect123', role: 'protection' },
};

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [role, setRole] = useState(null);
  const [selectedBarangay, setSelectedBarangay] = useState(barangayOptions[0]);
  const currentUser = role ? demoProfiles[role] : null;
  const login = useCallback((email, password) => {
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const account = demoAccounts[normalizedEmail];
    if (!account || account.password !== password) return false;
    setRole(account.role);
    return true;
  }, []);
  const logout = useCallback(() => setRole(null), []);
  const canAccess = useCallback(
    (page) => Boolean(role && pageAccess[page]?.includes(role)),
    [role],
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
    }),
    [role, currentUser, canAccess, login, logout, selectedBarangay],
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
