export type AudienceMode = 'patient' | 'student';
export type Verdict = 'debunked' | 'context' | 'backed';

export type SystemCategory =
  | 'Neurological'
  | 'Cardio & Chest'
  | 'First Aid & Myths'
  | 'General & Fatigue'
  | 'Infectious & ENT';

export type BodyRegion =
  | 'Head & Neuro'
  | 'Chest & Breathing'
  | 'Digestive'
  | 'Skin & First Aid'
  | 'Whole Body';

export interface Oldcarts {
  onset: string;
  location: string;
  duration: string;
  character: string;
  aggravatingRelieving: string;
  timing: string;
  severity: string;
}

export interface SymptomModule {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  systemCategory: SystemCategory;
  bodyRegion: BodyRegion;
  verdict: Verdict;
  verdictLabel: string;
  /** Plain-language explanation for Patient Mode */
  patientSummary: string;
  /** One plain-English sentence shown on browse cards */
  cardSummary: string;
  myth: string;
  mythSourceNote: string;
  reality: string;
  realityDetail: string;
  everydayMeaning: string;
  safeHomeCare: string[];
  avoid: string[];
  redFlags: string[];
  seeDoctorSoon: string[];
  student: {
    oldcarts: Oldcarts;
    differentials: string[];
    clinicalRedFlagReasoning: string[];
    historyPearls: string[];
  };
  pubmedQuery: string;
  drugQuery: string;
  /** Lucide icon key (see ModuleIcon map) — never an emoji */
  icon: string;
}

export interface VisitPrepInput {
  selectedSymptoms: string[];
  customSymptoms: string;
  duration: string;
  onset: string;
  severity: number;
  triggers: string[];
  helps: string;
  worsens: string;
  medications: string;
  allergies: string;
  otherConditions: string;
  questions: string;
  patientName?: string;
  visitDate?: string;
}

export interface PubMedArticle {
  pmid: string;
  title: string;
  authors: string[];
  journal: string;
  year: string;
  url: string;
}

export interface FdaLabel {
  brandName: string;
  genericName: string;
  purpose: string;
  warnings: string;
  url: string;
}

export type ResearchStatus = 'ok' | 'offline' | 'empty' | 'idle' | 'loading';

export interface ResearchResult {
  status: ResearchStatus;
  pubmed: PubMedArticle[];
  fda: FdaLabel[];
  message: string;
  queriedAt: string;
}
