export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  timestamp: Date;
}

export interface Citation {
  section: string;
  title: string;
  text: string;
  relevance: number;
  doc_type?: DocType;
  verified?: boolean;
  confidence?: "high" | "medium" | "low";
  doc_id?: string;
}

export interface OrdinanceDraft {
  id: string;
  title: string;
  template: OrdTemplateType;
  content: string;
  status: "draft" | "reviewed" | "finalized";
  complianceScore?: number;
  risks: ComplianceRisk[];
}

export interface ComplianceRisk {
  severity: "low" | "medium" | "high";
  section: string;
  description: string;
  recommendation: string;
}

export interface ReviewResult {
  overallScore: number;
  risks: ComplianceRisk[];
  structuralIssues: string[];
  missingSections: string[];
  citationWarnings?: CitationWarning[];
}

export interface CitationWarning {
  section: string;
  raw: string;
  verified: boolean;
  confidence: "high" | "medium" | "low";
  correctSection?: string;
  reason: string;
}

export interface DraftDetails {
  title: string;
  subjectMatter: string;
  keyProvisions: string;
  targetArea: string;
}

export interface SanggunianMember {
  id: string;
  name: string;
  position: string;
  committee: string;
  photo: string;
}

export type OrdTemplateType = "tax" | "regulatory" | "appropriation" | "general";
export type UserRole = "citizen" | "staff" | "member" | "admin";
export type Module = "ella" | "obra" | "yala";
export type DocType = "ra7160" | "ordinance" | "irr" | "dilg_opinion" | "jurisprudence";

export interface DocumentRecord {
  id: string;
  doc_type: DocType;
  title: string;
  section_number?: string;
  ordinance_number?: string;
  series_year?: number;
  ordinance_type?: string;
  book?: string;
  chapter?: string;
  rule_number?: number;
  topics?: string[];
  date_enacted?: string;
  authors?: string[];
  ra7160_sections?: number[];
  snippet: string;
  terms: Record<string, number>;
}

export interface SearchIndex {
  documents: DocumentRecord[];
  idf: Record<string, number>;
  avgDocLength: number;
  totalDocs: number;
}

export interface SearchResult {
  id: string;
  doc_type: DocType;
  title: string;
  section_number?: string;
  ordinance_number?: string;
  snippet: string;
  relevance: number;
}

export interface SanggunianMemberData {
  id: string;
  name: string;
  honorific: string;
  position: string;
  committee: string;
  photo: string;
  backdropColor?: string;
  order: number;
  isExOfficio: boolean;
  exOfficioTitle?: string;
}

export interface OrdinancePublishConfig {
  defaultYearRange: [number, number];
  excludedIds: string[];
  includedIds: string[];
}

export interface SiteConfig {
  municipalityName: string;
  province: string;
  region: string;
  tagline: string;
  aboutText: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  founded: string;
  population: string;
  barangayCount: number;
  area: string;
  incomeClass: string;
  logoPath: string;
  sealPath: string;
}
