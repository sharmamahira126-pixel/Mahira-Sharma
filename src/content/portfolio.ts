import type { ImageAsset, LinkAsset, Status } from './types'
import type { IconName } from '../components/ui/Icon'

/* ------------------------------------------------------------------ */
/*  HERO                                                               */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: 'IB Diploma student · Biochemistry & Biomedical Science',
  headline: 'Exploring the Science of Life, Health & Human Wellbeing.',
  intro: [
    'I am a high-school student interested in Biochemistry and Biomedical Science, with a curiosity about how scientific discoveries translate into better healthcare and real-world solutions.',
    'Through academic exploration, research interests, professional exposure, leadership experiences, and community initiatives, I am working towards understanding the connection between science, medicine, and society.',
  ],
  highlights: [
    { label: 'Academic Interest', value: 'BSc Biochemistry', icon: 'molecule' },
    { label: 'Alternative Interest', value: 'BSc Biomedical Science', icon: 'microscope' },
    { label: 'Social Impact Initiative', value: 'IronWise', icon: 'drop', to: '/ironwise' },
  ] as { label: string; value: string; icon: IconName; to?: string }[],
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */
export const about = {
  heading: 'My Journey & Interests',
  paragraphs: [
    'My interest in science began with a simple question: what is actually happening inside the body when we feel unwell? That curiosity has grown into a fascination with biochemistry and biomedical science, the molecular reactions, enzymes and cellular systems that keep us alive, and the ways they can go wrong.',
    'I am especially drawn to human physiology and healthcare: how diagnostic tests turn a blood sample into a clinical decision, how medicines are designed and tested, and how evidence reaches patients. My research interests in enzyme inhibition and pharmaceutical quality reflect this curiosity about the science behind everyday health choices.',
    'An internship at Meril Life Sciences Academy gave me first-hand exposure to the pharmaceutical and medical device industry, from healthcare regulation and market access to diagnostic instruments and robotic systems. Alongside academics, I have led student clubs, health-awareness programmes and community initiatives, which taught me that science matters most when it is communicated clearly and shared widely.',
  ],
  interests: [
    { title: 'Biochemistry & Molecular Science', text: 'Enzymes, metabolic pathways and the molecular reactions that sustain life.', icon: 'molecule' },
    { title: 'Biomedical Science', text: 'How human physiology works, and how disease is detected, understood and treated.', icon: 'microscope' },
    { title: 'Pharmaceutical Research', text: 'Drug quality, formulation and the journey of a medicine from lab to pharmacy shelf.', icon: 'pill' },
    { title: 'Healthcare & Diagnostics', text: 'The science behind clinical tests, analysers and evidence-based decisions.', icon: 'pulse' },
    { title: 'Scientific Writing', text: 'Short essays that start with an everyday question and follow it into the biochemistry.', icon: 'pen' },
    { title: 'Community Health Awareness', text: 'Making health knowledge accessible, especially for adolescent girls.', icon: 'people' },
  ] as { title: string; text: string; icon: IconName }[],
}

/* ------------------------------------------------------------------ */
/*  ACADEMICS                                                          */
/* ------------------------------------------------------------------ */
export const academics = {
  schools: [
    {
      grades: 'Grades 9 & 10',
      school: 'Shree Swaminarayan Gurukul',
      place: 'Vapi, Gujarat',
      curriculum: 'CBSE',
    },
    {
      grades: 'Grades 11 & 12',
      school: 'Jain International Residential School',
      place: 'Kanakapura Road, Bengaluru, Karnataka',
      curriculum: 'International Baccalaureate (IB) Diploma Programme',
    },
  ],

  /** CBSE results (out of 100). Edit values as needed. */
  cbse: {
    columns: ['Grade 9', 'Grade 10'],
    rows: [
      { subject: 'English', scores: [90, 95] },
      { subject: 'Mathematics', scores: [89, 90] },
      { subject: 'Science', scores: [85, 96] },
      { subject: 'Hindi', scores: [89, 91] },
      { subject: 'Social Studies', scores: [90, 89] },
      { subject: 'Healthcare', scores: [100, 99] },
    ],
  },

  /**
   * IB scores (1–7 scale).
   * - Grade 11 Midterms: from the master sheet.
   * - Grade 11 Finals: school transcript, Semester 2 examination, April 2026.
   * Use null for scores not yet available; they display as "to come".
   */
  ib: {
    columns: ['Grade 11 Midterms', 'Grade 11 Finals', 'Grade 12 Midterms'],
    rows: [
      { subject: 'English A: Language & Literature', level: 'SL', scores: [7, 7, null] },
      { subject: 'Hindi B', level: 'SL', scores: [6, 6, null] },
      { subject: 'Mathematics: Analysis & Approaches', level: 'HL', scores: [5, 4, null] },
      { subject: 'Biology', level: 'HL', scores: [6, 5, null] },
      { subject: 'Chemistry', level: 'HL', scores: [6, 4, null] },
      { subject: 'Business Management', level: 'SL', scores: [7, 6, null] },
    ] as { subject: string; level: 'SL' | 'HL'; scores: (number | null)[] }[],
    /** Totals exactly as recorded; null = not recorded. */
    totals: [null, 32, null] as (number | null)[],
    note: 'Grade 11 Finals are from the school transcript (Semester 2 examination, April 2026). Grade 12 midterms have not yet taken place.',
  },

  distinctions: [
    'English Olympiad (Grade 10): Gold medal, second rank.',
  ],
}

/* ------------------------------------------------------------------ */
/*  ACTIVITIES                                                         */
/* ------------------------------------------------------------------ */
export interface Activity {
  id: string
  title: string
  organisation?: string
  role: string
  achievement?: string
  period?: string
  category: 'Professional' | 'Competition' | 'Leadership' | 'Community' | 'Virtual Experience' | 'Writing'
  status: Status
  points: string[]
  image: ImageAsset
  /** Optional certificate / evidence link. */
  link?: LinkAsset
}

export const activities: Activity[] = [
  {
    id: 'meril',
    title: 'Meril Life Sciences Academy',
    role: 'Intern, Learning & Development',
    period: 'Grade 11',
    category: 'Professional',
    status: 'completed',
    points: [
      'Independently researched and designed a 28-slide financial literacy course titled “Smart Money, Smart Work”.',
      'Covered budgeting, financial psychology, delayed gratification and compounding.',
      'Curated learning resources for L&D, Marketing and Creative teams.',
      'Attended cross-functional sessions on healthcare regulation, pricing and market access.',
      'Visited product demonstration facilities to understand diagnostic instruments and robotic systems.',
    ],
    image: { src: '', alt: 'Meril, L&D team' },
    link: { label: 'View certificate', href: '' },
  },
  {
    id: 'cry',
    title: 'CRY – Child Rights and You',
    role: 'Volunteer Fundraiser · Youth Change Champions',
    achievement: 'Certificate of appreciation for outstanding performance',
    period: 'June 2026',
    category: 'Community',
    status: 'completed',
    points: [
      'Took part in Youth Change Champions, CRY’s one-month high-school internship (1–30 June 2026), and raised ₹10,000.',
      'Conducted field surveys to understand barriers to children’s education.',
      'Created a presentation based on field findings.',
      'Participated in workshops on child rights.',
    ],
    image: { src: 'images/cry-certificate.jpg', alt: 'CRY certificate' },
    link: { label: 'View certificate', href: 'images/cry-certificate.jpg' },
  },
  {
    id: 'makeathon',
    title: 'Stonehill International School Makeathon',
    role: 'Team Member · Project MicroMint',
    achievement: 'First Place, FinTech Category',
    period: 'Grade 11',
    category: 'Competition',
    status: 'completed',
    points: [
      'Worked in a four-person team to build MicroMint.',
      'Developed a fintech concept helping microfinance operators track small cash flows and low-denomination notes.',
      'Contributed to product aesthetics, creative design and technical implementation.',
    ],
    image: { src: '', alt: 'MicroMint team' },
    link: { label: 'View certificate', href: '' },
  },
  {
    id: 'pitch',
    title: 'Business Pitch Competition',
    organisation: 'Jain International Residential School',
    role: 'Marketing Head',
    achievement: 'First Prize',
    category: 'Competition',
    status: 'completed',
    points: [
      'Worked on an innovative eyewear concept involving glucose-based adjustable optical power.',
      'Contributed to product positioning, pricing and go-to-market strategy.',
      'Presented the concept to external judges.',
    ],
    image: { src: '', alt: 'pitch day' },
    link: { label: 'View certificate', href: '' },
  },
  {
    id: 'media',
    title: 'Student Media Team',
    role: 'Editor & Photographer',
    category: 'Leadership',
    status: 'completed',
    points: [
      'Filmed and edited school events.',
      'Created photography and video content.',
      'Managed editing and publishing requirements for the student-run media platform.',
    ],
    image: { src: '', alt: 'behind the camera' },
  },
  {
    id: 'laureate',
    title: 'Laureate Club',
    role: 'Head',
    category: 'Leadership',
    status: 'completed',
    points: [
      'Led a student public-speaking club with weekly Friday sessions.',
      'Conducted declamation, extempore and debate activities.',
      'Encouraged participation and confidence among members.',
    ],
    image: { src: '', alt: 'Friday Laureate session' },
  },
  {
    id: 'menstrual',
    title: 'Menstrual Awareness Programme',
    role: 'Overall Head',
    category: 'Community',
    status: 'completed',
    points: [
      'Led a three-person student team.',
      'Conducted a menstrual health awareness session for approximately 300 girls.',
      'Covered menstrual hygiene, available products, physiology and common myths.',
      'Created an anonymous question box, the “Pink Box”, for students.',
    ],
    image: { src: '', alt: 'the Pink Box' },
  },
  {
    id: 'goodwin',
    title: 'Goodwin – Life Sciences Litigation Job Simulation',
    role: 'Participant',
    period: 'May 2026',
    category: 'Virtual Experience',
    status: 'completed',
    points: [
      'Completed a Forage virtual job simulation set in a life sciences dispute.',
      'Tasks: assessing subject-matter jurisdiction, conducting focused legal research and advising the client on strategic next steps.',
    ],
    image: { src: 'images/goodwin-certificate.jpg', alt: 'Goodwin certificate' },
    link: { label: 'View certificate', href: 'images/goodwin-certificate.jpg' },
  },
  {
    id: 'walmart',
    title: 'Walmart – Pharmacy Technician Job Simulation',
    role: 'Participant',
    period: 'January 2026',
    category: 'Virtual Experience',
    status: 'completed',
    points: [
      'Completed a Forage virtual job simulation in a pharmacy setting.',
      'Tasks: filling prescriptions and supporting safe operations; problem-solving, prioritisation and proactive teamwork.',
    ],
    image: { src: 'images/walmart-certificate.jpg', alt: 'Walmart certificate' },
    link: { label: 'View certificate', href: 'images/walmart-certificate.jpg' },
  },
  {
    id: 'franklin',
    title: 'Franklin Essay Prize 2026',
    organisation: 'Essai Education',
    role: 'Participant · Natural Sciences',
    period: '2026',
    category: 'Writing',
    status: 'completed',
    points: [
      'Submitted an essay in the Natural Sciences category, awarded a certificate of participation by Essai Education.',
      'Explored the relationship between scientific progress and evolving ethical frameworks.',
      'Researched IVF, vaccines, organ transplantation and the Tuskegee Syphilis Study.',
    ],
    image: { src: 'images/franklin-certificate.jpg', alt: 'Franklin certificate' },
    link: { label: 'Read essay (PDF)', href: 'documents/franklin-essay-2026.pdf' },
  },
]

/* ------------------------------------------------------------------ */
/*  RESEARCH                                                           */
/* ------------------------------------------------------------------ */
export interface ResearchProject {
  id: string
  label: string
  title: string
  status: Status
  /** Free text shown next to the status, e.g. journal name. Leave empty if unknown. */
  publicationDetails: string
  sections: { heading: string; text: string }[]
  links: LinkAsset[]
}

export const research: ResearchProject[] = [
  {
    id: 'rp1',
    label: 'Research Project 1 · Grade 11',
    title:
      'To What Extent Do Aqueous Extracts of Common Indian Kitchen Spices (Turmeric, Cinnamon and Clove) Inhibit Alpha-Amylase Activity In Vitro, and Does the Inhibition Follow a Dose-Response Relationship?',
    status: 'published',
    publicationDetails: '', // e.g. 'Journal name, Volume(Issue), Year'. Do not guess.
    sections: [
      {
        heading: 'Research question',
        text: 'Can aqueous extracts of turmeric, cinnamon and clove reduce the activity of alpha-amylase, the enzyme that begins breaking starch into sugars, and does greater extract concentration produce greater inhibition?',
      },
      {
        heading: 'Hypothesis',
        text: 'Each spice extract will inhibit alpha-amylase activity in vitro, and the degree of inhibition will increase with extract concentration, following a dose-response relationship.',
      },
      {
        heading: 'Experimental methodology',
        text: 'Prepare aqueous extracts at a range of concentrations; incubate each with alpha-amylase and a starch substrate under controlled temperature and pH; measure remaining starch or released reducing sugars colourimetrically; compare against an uninhibited control and plot percentage inhibition against concentration.',
      },
      {
        heading: 'Potential application',
        text: 'Contributes to evidence-based dietary guidance by testing whether everyday Indian kitchen spices could play a supporting role in moderating starch digestion, a question relevant to blood-glucose management.',
      },
    ],
    links: [
      { label: 'Research document (PDF)', href: '' },
      { label: 'Publication link', href: '' },
    ],
  },
  {
    id: 'rp2',
    label: 'Research Project 2 · Grade 12',
    title:
      'Do Generic and Branded Paracetamol 500 mg Tablets Sold in India Differ in Disintegration and Dissolution Time Under Simulated Gastric and Intestinal pH?',
    status: 'ongoing',
    publicationDetails: '',
    sections: [
      {
        heading: 'Research question',
        text: 'Do generic and branded paracetamol 500 mg tablets available in India break down and dissolve at different rates in conditions that simulate the stomach and intestine?',
      },
      {
        heading: 'Comparative approach',
        text: 'A side-by-side comparison of branded and generic tablets of the same strength, tested under identical conditions at two physiologically relevant pH levels.',
      },
      {
        heading: 'Proposed methodology',
        text: 'Measure disintegration time for each tablet in simulated gastric (acidic) and intestinal (near-neutral) media at body temperature, then measure dissolution over time; repeat trials for reliability and compare results statistically.',
      },
      {
        heading: 'Potential relevance',
        text: 'Offers evidence that could inform consumer and pharmacy guidance on whether lower-cost generic paracetamol performs comparably to branded versions.',
      },
    ],
    links: [
      { label: 'Research document (PDF)', href: '' },
      { label: 'Publication link', href: '' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/*  INTERNSHIPS                                                        */
/* ------------------------------------------------------------------ */
export const internships = {
  completed: {
    title: 'Meril Life Sciences Academy',
    subtitle: 'Learning & Development Internship · Grade 11',
    summary:
      'Designed the 28-slide financial literacy course “Smart Money, Smart Work”, curated learning resources for L&D, Marketing and Creative teams, joined cross-functional sessions on healthcare regulation, pricing and market access, and visited product demonstration facilities for diagnostic instruments and robotic systems.',
    /** Mahira's personal reflection. Leave empty to show a placeholder prompt. */
    reflection: '',
    certificate: { src: '', alt: 'Meril Life Sciences Academy internship certificate' } as ImageAsset,
    documents: [
      { label: 'Certificate', href: '' },
      { label: 'Recommendation letter', href: '' },
    ] as LinkAsset[],
  },
  planned: [
    {
      title: 'Clinical Biochemistry and Diagnostics Lab Internship',
      where: 'NABL-accredited diagnostic laboratory or hospital pathology department',
      duration: '3–4 weeks (school break)',
      focus:
        'Follow a patient sample from collection to report, and learn how blood glucose, lipid, liver, kidney and thyroid tests work biochemically, along with laboratory quality control.',
    },
    {
      title: 'Pharmaceutical / Biotechnology Industry Internship',
      where: 'Quality Control or R&D department',
      duration: 'To be confirmed',
      focus:
        'Understand how medicines are tested for quality and consistency, and how research and development turns scientific ideas into products.',
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  ONLINE LEARNING                                                    */
/* ------------------------------------------------------------------ */
export const courses: {
  title: string
  provider: string
  description: string
  status: Status
  courseLink: LinkAsset
  certificate: LinkAsset
}[] = [
  {
    title: 'Industrial Biotechnology',
    provider: 'University of Manchester · Coursera',
    description:
      'Exploration of enzyme discovery, synthetic biology, and bioprocessing applications in pharmaceuticals, biofuels, and biomaterials.',
    status: 'planned',
    courseLink: { label: 'Course page', href: '' },
    certificate: { label: 'Certificate', href: '' },
  },
]

// Blog posts live in ./blogs.ts
