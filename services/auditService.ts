
import { AuditEntry } from '../types';

let globalLogs: AuditEntry[] = [
  {
    id: 'LOG-001',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toLocaleString(),
    action: 'DATA_ACCESS',
    actor: 'System Admin',
    details: 'Database integrity check performed.',
    ipAddress: '192.168.1.1'
  },
  {
    id: 'LOG-002',
    timestamp: new Date(Date.now() - 1000 * 60 * 20).toLocaleString(),
    action: 'REPORT_EXPORT',
    actor: 'Dr. Harrison',
    details: 'Exported oncology report for PAT-102.',
    ipAddress: '10.0.4.155'
  }
];

export const auditService = {
  log: (action: AuditEntry['action'], actor: string, details: string) => {
    const newEntry: AuditEntry = {
      id: `LOG-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      timestamp: new Date().toLocaleString(),
      action,
      actor,
      details,
      ipAddress: '10.0.8.' + Math.floor(Math.random() * 255)
    };
    globalLogs = [newEntry, ...globalLogs].slice(0, 50);
    return newEntry;
  },
  getLogs: () => [...globalLogs]
};
