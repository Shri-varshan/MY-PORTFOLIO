export interface Project {
  id: string;
  index: string;
  name: string;
  shortName: string;
  category: string;
  status: 'COMPLETED' | 'IN PROGRESS' | 'ONGOING FREELANCE';
  tagline: string;
  description: string;
  problem: string;
  objectives: string[];
  features: string[];
  stack: string[];
  accent: string;
  visual: 'erp' | 'health' | 'fleet' | 'obd';
}

export const projects: Project[] = [
  {
    id: 'sri-sarvam',
    index: '01',
    name: 'Sri Sarvam Snacks — Order-to-Audit ERP',
    shortName: 'Sri Sarvam ERP',
    category: 'FULL-STACK DEVELOPMENT / ENTERPRISE SOFTWARE',
    status: 'IN PROGRESS',
    tagline: 'A manufacturing ERP that runs production, inventory, sales and audits on one hash-chained ledger.',
    description:
      'A full-stack ERP platform for snack manufacturing operations, integrating production, inventory, sales, billing, and accounting workflows across five role-based portals.',
    problem:
      'Small manufacturers track production, stock, and billing in disconnected spreadsheets. Reconciliation is manual, errors compound silently, and there is no trustworthy audit trail connecting raw materials to dispatched invoices.',
    objectives: [
      'Unify production, inventory, sales, and accounting in one system',
      'Make stock movements verifiable and tamper-evident',
      'Give each role a purpose-built portal without data overlap',
      'Handle GST invoicing and payment tracking end to end',
    ],
    features: [
      'Recipe-based production tracking with batch yield analysis',
      'Raw material costing and inventory management',
      'Append-only SHA-256 hash-chained stock ledger',
      'PostgreSQL Row-Level Security with role-based access control',
      'GST invoicing, order approval, and dispatch management',
      'Payment tracking and audit verification',
      'Five portals: production, sales, administration, auditing, ownership',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    accent: '#FFC832',
    visual: 'erp',
  },
  {
    id: 'healthflow',
    index: '02',
    name: 'HealthFlow AI — Hospital Operations Platform',
    shortName: 'HealthFlow AI',
    category: 'FULL-STACK DEVELOPMENT / HEALTHCARE TECHNOLOGY',
    status: 'COMPLETED',
    tagline: 'A centralized hospital operations dashboard covering patients, beds, doctors and appointments.',
    description:
      'A centralized hospital operations dashboard for managing patients, doctors, beds, appointments, and operational reports.',
    problem:
      'Hospitals juggle patient flow, bed availability, and doctor schedules across paper registers and disconnected tools, delaying decisions when every minute matters.',
    objectives: [
      'Centralize patient, doctor, bed, and appointment data',
      'Prioritize patients by urgency',
      'Generate operational reports on demand',
    ],
    features: [
      'Patient management with priority levels',
      'Doctor availability tracking',
      'Bed occupancy management',
      'Appointment scheduling',
      'Notifications and structured MySQL relationships',
      'CSV export and centralized operational reporting',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    accent: '#FFC832',
    visual: 'health',
  },
  {
    id: 'fleet-orchestrator',
    index: '03',
    name: 'Fleet Orchestrator — AI-Based Fleet Coordination System',
    shortName: 'Fleet Orchestrator',
    category: 'ARTIFICIAL INTELLIGENCE / INTELLIGENT MOBILITY',
    status: 'COMPLETED',
    tagline: 'Centralized intelligence that lets connected fleets make coordinated routing decisions.',
    description:
      'An AI-based fleet coordination system designed to enable connected vehicles to make coordinated routing decisions through centralized intelligence.',
    problem:
      'Individual vehicles optimize only for themselves. Fleets lack a network-level view, so congestion builds, emergency vehicles get stuck, and total travel efficiency suffers.',
    objectives: [
      'Coordinate routing decisions at fleet level',
      'Reduce congestion and improve travel efficiency',
      'Prioritize emergency vehicles across the network',
      'Analyze network-wide transportation impact',
    ],
    features: [
      'AI-based vehicle coordination',
      'Coordinated routing decisions',
      'Traffic congestion reduction analysis',
      'Fleet-level movement optimization',
      'Emergency vehicle prioritization',
      'Network-wide transportation impact analysis',
    ],
    stack: ['Python', 'Artificial Intelligence', 'Routing Algorithms', 'Data Analysis'],
    accent: '#FFC832',
    visual: 'fleet',
  },
  {
    id: 'obd2',
    index: '04',
    name: 'OBD2 Vehicle Scanning & Automotive Diagnostics System',
    shortName: 'OBD2 Diagnostics',
    category: 'AUTOMOTIVE TECHNOLOGY / SOFTWARE ENGINEERING',
    status: 'IN PROGRESS',
    tagline: 'Software that reads, decodes, and explains what a vehicle is trying to say.',
    description:
      'An automotive-focused software system for retrieving and analyzing vehicle diagnostic information through OBD2.',
    problem:
      'Vehicle diagnostics are locked behind expensive workshop tools. An accessible software layer can decode OBD2 data and surface potential issues before they become failures.',
    objectives: [
      'Retrieve diagnostic data through the OBD2 interface',
      'Analyze vehicle information in software',
      'Identify potential vehicle issues programmatically',
    ],
    features: [
      'Vehicle diagnostic information retrieval',
      'OBD2-based diagnostic data handling',
      'Analysis of vehicle information',
      'Software-based identification of potential issues',
      'Application of programming concepts to automotive diagnostics',
    ],
    stack: ['Python', 'OBD2', 'Automotive Protocols', 'Data Analysis'],
    accent: '#FFC832',
    visual: 'obd',
  },
];

export const nextProjectOf = (id: string): Project => {
  const i = projects.findIndex((p) => p.id === id);
  return projects[(i + 1) % projects.length];
};
