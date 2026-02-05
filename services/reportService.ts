
import { MedicalReport, AnalysisStatus } from '../types';

const STORAGE_KEY = 'nithin_reports';

export const reportService = {
  getReports: (): MedicalReport[] => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  },

  saveReport: (report: MedicalReport) => {
    const reports = reportService.getReports();
    const index = reports.findIndex(r => r.id === report.id);
    if (index > -1) {
      reports[index] = report;
    } else {
      reports.push(report);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  },

  deleteReport: (id: string) => {
    const reports = reportService.getReports();
    const filtered = reports.filter(r => r.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  getReportById: (id: string): MedicalReport | undefined => {
    return reportService.getReports().find(r => r.id === id);
  },

  getReportsByPatient: (patientUsername: string): MedicalReport[] => {
    return reportService.getReports().filter(r => 
      r.patientUsername === patientUsername
    );
  },

  updateStatus: (id: string, status: AnalysisStatus, remarks?: string, patientUsername?: string) => {
    const report = reportService.getReportById(id);
    if (report) {
      report.status = status;
      if (remarks) report.doctorRemarks = remarks;
      if (patientUsername) report.patientUsername = patientUsername;
      reportService.saveReport(report);
    }
  },

  completePayment: (id: string) => {
    const report = reportService.getReportById(id);
    if (report) {
      report.paymentStatus = 'PAID';
      report.status = AnalysisStatus.PAYMENT_COMPLETED;
      reportService.saveReport(report);
    }
  }
};
