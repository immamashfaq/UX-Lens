export type Severity = "Low" | "Medium" | "High";

export type BoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type AuditIssue = {
  id: string;
  title: string;
  category: "Usability" | "Accessibility" | "Visual Hierarchy" | "Information Architecture" | "Content UX" | "Mobile UX" | "Conversion UX";
  severity: Severity;
  explanation: string;
  recommendation: string;
  selector?: string; // For DOM Inspector (Feature 2)
  htmlSnippet?: string; // For DOM Inspector (Feature 2)
  boundingBox?: BoundingBox; // For Spotlight Focus Overlays
};

export type PageReport = {
  name: string;
  url: string;
  scores: {
    ux: number;
    accessibility: number;
    conversion: number;
    mobile: number;
  };
  summary: string;
  issues: AuditIssue[];
  recommendations: {
    quickFixes: string[];
    design: string[];
    accessibility: string[];
    content: string[];
    mobile: string[];
  };
  screenshotUrl?: string; // For Visual Audits (Feature 1)
  visualCritique?: string; // For Visual Audits (Feature 1)
};

export type AuditReport = {
  url: string;
  createdAt: string;
  pages: PageReport[];
};
