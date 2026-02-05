
export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  CLINIC = 'CLINIC',
  DOCTOR = 'DOCTOR',
  PATIENT = 'PATIENT'
}

export enum DoctorSpecialty {
  ONCOLOGIST = 'Oncologist',
  PULMONOLOGIST = 'Pulmonologist',
  PHYSICIAN = 'Physician',
  THORACIC_SURGEON = 'Thoracic Surgeon'
}

export enum AnalysisStatus {
  AWAITING_REVIEW = 'Awaiting Doctor Approval',
  APPROVED_PAYMENT_PENDING = 'Approved – Payment Required',
  PAYMENT_COMPLETED = 'Payment Completed',
  NEEDS_RESCAN = 'Needs Rescan',
  REJECTED = 'Rejected',
  URGENT_REVIEW = 'Urgent Review Required',
  UNDER_REVIEW = 'Under Review',
  CONFIRMED = 'Confirmed'
}

export enum CancerStage {
  STAGE_I = 'Stage I',
  STAGE_II = 'Stage II',
  STAGE_III = 'Stage III',
  STAGE_IV = 'Stage IV'
}

export enum LungRadsCategory {
  CAT_1 = '1 (Negative)',
  CAT_2 = '2 (Benign)',
  CAT_3 = '3 (Probably Benign)',
  CAT_4A = '4A (Suspicious)',
  CAT_4B = '4B (Suspicious)',
  CAT_4X = '4X (Highly Suspicious)'
}

export interface User {
  username: string;
  role: UserRole;
  fullName: string;
  age?: number;
  phoneNumber?: string;
  address?: string;
  aadhaarNumber?: string;
  specialty?: DoctorSpecialty;
  createdAt: string;
}

export interface ModelComparison {
  name: string;
  accuracy: number;
  confidence: number;
  result: string;
}

export interface CalibrationPoint {
  slice: number;
  confidence: number;
}

export interface ImageFindings {
  lobeLocation: string;
  noduleSize: string;
  density: 'Solid' | 'Subsolid' | 'Ground-glass';
  shape: string;
  margins: 'Smooth' | 'Lobulated' | 'Spiculated' | 'Irregular';
  lymphadenopathy: string;
  pleuralEffusion: string;
  metastaticSigns: string;
}

export interface TNMStaging {
  tCategory: string;
  nCategory: string;
  mCategory: string;
  estimatedStage: CancerStage;
}

export interface LongitudinalAssessment {
  status: 'Stable' | 'Slow-growing' | 'Rapidly progressive';
  growthVelocity: string;
  intervalChange: string;
  baselineDate: string;
  trendAnalysis: string;
}

export interface RadiogenomicPanel {
  suggestedPatterns: string[];
  molecularProbability: Array<{ marker: string; likelihood: string }>;
  researchDisclaimer: string;
}

export interface AISelfCritique {
  potentialErrors: string[];
  imagingLimitations: string;
  clinicalMimics: string[];
  confidenceReducedBy: string[];
}

export interface SecondReaderOpinion {
  readerId: string;
  assessment: string;
  confidence: number;
}

export interface SyntheticSecondReader {
  reader1: SecondReaderOpinion;
  reader2: SecondReaderOpinion;
  agreementStatus: 'Consensus' | 'Divergence' | 'Partial Agreement';
  consensusConfidence: number;
}

export interface TumorBoardOpinion {
  specialty: string;
  opinion: string;
}

export interface TumorBoardPanel {
  consensusSummary: string;
  opinions: TumorBoardOpinion[];
}

export interface MedicalReport {
  id: string;
  patientName: string;
  patientId: string;
  patientUsername?: string;
  age: number;
  scanDate: string;
  scanTime: string;
  prob: number;
  risk: RiskLevel;
  findings: string; 
  detailedFindings: ImageFindings;
  aiInterpretation: Array<{ condition: string; probability: number }>;
  malignancyAssessment: {
    probability: number;
    confidence: number;
    uncertaintyMargin: string;
  };
  cancerStaging: TNMStaging;
  lungRads: {
    category: LungRadsCategory;
    interpretation: string;
    recommendation: string;
  };
  aiSelfCritique: AISelfCritique;
  syntheticSecondReader: SyntheticSecondReader;
  tumorBoard: TumorBoardPanel;
  longitudinalAssessment?: LongitudinalAssessment;
  radiogenomicPanel?: RadiogenomicPanel;
  clinicalSignificance: string;
  recommendations: {
    fleischner: string;
    nccn: string;
    followUp: string;
  };
  treatmentOptions?: string[];
  limitations: string[];
  finalDisclaimer: string;
  doctorRemarks?: string;
  rejectionReason?: string;
  status: AnalysisStatus;
  paymentStatus: 'UNPAID' | 'PAID';
  paymentAmount: number;
  clinicName: string;
  doctorName: string;
  imageUrl?: string;
  previousImageUrl?: string;
  growthPercentage?: number;
  modelComparisons?: ModelComparison[];
  calibrationData?: CalibrationPoint[];
  approvalTime?: string;
}

export interface AnalysisResult extends MedicalReport {
  timestamp: string;
  notes: string[];
  auditLog: any[];
  finalApproval: boolean;
  uncertaintyBand: number;
  isEscalated: boolean;
  probability: number;
  riskLevel: RiskLevel;
  confidence: number;
  markers: {
    noduleSize: string;
    shape: string;
    edge: string;
    explanation: string;
  };
  staging: {
    stage: string;
    description: string;
    survivalRate: string;
    nextStep: string;
  };
  differential: Array<{ condition: string; probability: number }>;
  guidelines: {
    recommendation: string;
  };
  transparency: {
    ageRange: string;
    genderRatio: string;
    limitations: string[];
  };
  comparison: {
    previousScanDate: string;
    previousNoduleSize: string;
    growthPercentage: number;
    changeStatus: string;
  };
  modelComparison: ModelComparison[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  details: string;
  ipAddress: string;
}
