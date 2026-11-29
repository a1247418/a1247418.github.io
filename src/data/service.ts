export interface ServiceItem {
  name: string;
  years: string;
}

export interface ServiceGroup {
  title: string;
  items: ServiceItem[];
}

// Most recent first within each group
export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Invited talks & lectures',
    items: [
      { name: 'Invited talk, NFDI4Earth (National Research Data Infrastructure for Earth System Sciences)', years: '2024' },
      { name: 'Lecturer, BIFOLD-AQTIVATE Workshop on Machine Learning', years: '2024' },
    ],
  },
  {
    title: 'Session organization',
    items: [
      { name: 'Session organizer, Danish Digitalization, Data Science and AI (D3A)', years: '2027' },
      { name: 'Special session organizer, World Conference on eXplainable Artificial Intelligence (xAI)', years: '2025–2027' },
    ],
  },
  {
    title: 'Reviewing — journals',
    items: [
      { name: 'Artificial Intelligence and Law (Springer)', years: '2026' },
      { name: 'Array (Elsevier)', years: '2026' },
      { name: 'IEEE Transactions on Information Forensics and Security (TIFS)', years: '2026' },
      { name: 'Neural Networks (Elsevier)', years: '2025' },
      { name: 'IEEE Access', years: '2024' },
      { name: 'IEEE Transactions on Neural Networks and Learning Systems (TNNLS)', years: '2024' },
    ],
  },
  {
    title: 'Reviewing — conferences & workshops',
    items: [
      { name: 'Northern Lights Deep Learning Conference (NLDL)', years: '2026, 2027' },
      { name: 'World Conference on eXplainable Artificial Intelligence (xAI)', years: '2025–2027' },
      { name: 'CVPR Workshop on Explainable AI for Computer Vision (XAI4CV)', years: '2026' },
      { name: 'ICLR Workshop on Representational Alignment (Re-Align)', years: '2025, 2026' },
      { name: 'ICML Workshop on World Models', years: '2025' },
      { name: 'NeurIPS Workshop on Behavioral Machine Learning', years: '2024' },
    ],
  },
];
