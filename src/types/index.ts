export interface BioZoomLevel {
  id: string;
  name: string;
  scale: string;
  magnification: string;
  description: string;
  structures: string[];
  keyInsight: string;
  physicsRole: string;
}

export interface LayerInfo {
  id: number;
  name: string;
  thickness: string;
  candidateMaterial: string;
  role: string;
  engineeringDetails: string[];
  color: string;
  borderColor: string;
}

export type SurfaceCondition = 'dry' | 'damp' | 'oily' | 'rough';

export interface SurfaceData {
  id: SurfaceCondition;
  title: string;
  conditionName: string;
  contactEfficiency: number; // 0 to 1 multiplier (eta)
  description: string;
  microscopicMechanism: string;
  impactOnAdhesion: string;
  recommendedPrep: string;
  statusBadge: 'Optimal' | 'Degraded' | 'Severe Degradation' | 'Reduced Contact';
}

export interface ScientificReference {
  id: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  doiOrUrl: string;
  citationText: string;
  findingSummary: string;
  keyMetric?: string;
}

export interface RDStage {
  step: number;
  phase: string;
  title: string;
  objective: string;
  tasks: string[];
  challenges: string;
  status: 'Literature Validated' | 'In Silico Modeled' | 'Proposed Architecture' | 'Future Protocol';
}

export interface TeacherStep {
  stepNumber: number;
  title: string;
  sectionTarget: string;
  keyTalkingPoint: string;
  whatToShow: string;
  conclusionTakeaway: string;
}
