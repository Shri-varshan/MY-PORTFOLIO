export interface PortfolioDoc {
  id: string;
  title: string;
  category: 'RESUME' | 'CERTIFICATE' | 'INTERNSHIP';
  meta: string;
  storagePath: string;
}

export const documents: PortfolioDoc[] = [
  {
    id: 'resume',
    title: 'Full Resume — Shri Varshan J',
    category: 'RESUME',
    meta: 'Complete resume · skills, projects, experience',
    storagePath: 'resume.pdf',
  },
  {
    id: 'sap-data-analyst',
    title: 'SAP Certified — Data Analyst (SAP Analytics Cloud)',
    category: 'CERTIFICATE',
    meta: 'SAP · Issued Oct 2026',
    storagePath: 'certificates/sap-data-analyst.pdf',
  },
  {
    id: 'aws-ml',
    title: 'AWS Machine Learning Engineer Associate',
    category: 'CERTIFICATE',
    meta: 'Exam Prep Plan (MLA-C01) · September 2026',
    storagePath: 'certificates/aws-ml-engineer.pdf',
  },
  {
    id: 'nptel-ob',
    title: 'NPTEL Organizational Behaviour — Elite',
    category: 'CERTIFICATE',
    meta: '75% · IIT Hyderabad · Jul–Oct 2026',
    storagePath: 'certificates/nptel-organizational-behaviour.pdf',
  },
  {
    id: 'annai-internship',
    title: 'Business Management Internship Certificate',
    category: 'INTERNSHIP',
    meta: 'Annai Digital Printing · July 2026',
    storagePath: 'certificates/annai-digital-printing.jpg',
  },
  {
    id: 'pentagon-internship',
    title: 'Developer Internship Certificate',
    category: 'INTERNSHIP',
    meta: 'Pentagon Innovations · July 2025',
    storagePath: 'certificates/pentagon-innovations.jpg',
  },
];

export const docUrl = (doc: PortfolioDoc): string => `/documents/${doc.storagePath}`;
