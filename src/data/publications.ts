import csvText from './publications.csv?raw';

export type VenueType = 'Conference' | 'Journal' | 'Workshop' | 'Preprint';

export interface Publication {
  authors: string[]; // "Last, First" as exported by Google Scholar
  title: string;
  venue: string;
  year: number;
  volume?: string;
  number?: string;
  pages?: string;
  publisher?: string;
  link?: string;
  pdf?: string;
  code?: string;
  selected: boolean;
  type?: VenueType;
  short?: string; // venue abbreviation shown as a tag, e.g. "ICML"
  topics: string[]; // ids from researchAreas
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
}

// Publications are tagged with these ids in the "Topics" column (semicolon-separated)
export const researchAreas: ResearchArea[] = [
  {
    id: 'alignment',
    title: 'Human–machine alignment',
    description:
      'How the representations of vision, language and generative models compare to human similarity judgments, and how human knowledge can make models more robust.',
  },
  {
    id: 'interpretability',
    title: 'Explainability & interpretability',
    description:
      'Detecting and removing spurious "Clever-Hans" strategies, and understanding models through sparse autoencoders and targeted interventions.',
  },
  {
    id: 'security',
    title: 'Trustworthy ML for security',
    description:
      'Sound evaluation of malware classifiers: dataset curation, concept drift and explaining security models.',
  },
  {
    id: 'generative',
    title: 'Generative model representations',
    description:
      'What latent diffusion models represent internally, from positional embeddings and anomalies to alignment with human perception.',
  },
  {
    id: 'other',
    title: 'Earlier & other work',
    description: 'Counterfactual inference, visual analytics, astronomy, and algorithmic risk assessment in the judiciary.',
  },
];

// Minimal RFC 4180 parser: quoted fields, escaped quotes (""), CRLF line endings
const parseCSV = (text: string): string[][] => {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1); // strip BOM

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field.trim());
      field = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && text[i + 1] === '\n') i++;
      row.push(field.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }
  row.push(field.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
};

const splitList = (value?: string) => (value || '').split(';').map((s) => s.trim()).filter(Boolean);

const loadPublications = (): Publication[] => {
  const [header, ...rows] = parseCSV(csvText);
  const col = (row: string[], name: string) => row[header.indexOf(name)] || undefined;

  return rows
    .map((row) => ({
      authors: splitList(col(row, 'Authors')),
      title: col(row, 'Title') || 'Untitled',
      venue: col(row, 'Publication') || '',
      year: parseInt(col(row, 'Year') || '') || new Date().getFullYear(),
      volume: col(row, 'Volume'),
      number: col(row, 'Number'),
      pages: col(row, 'Pages'),
      publisher: col(row, 'Publisher'),
      link: col(row, 'Link'),
      pdf: col(row, 'PDF'),
      code: col(row, 'Code'),
      selected: /^(1|yes|true|x)$/i.test(col(row, 'Selected') || ''),
      type: col(row, 'Type') as VenueType | undefined,
      short: col(row, 'Short'),
      topics: splitList(col(row, 'Topics')),
    }))
    .sort((a, b) => b.year - a.year);
};

export const publications = loadPublications();
