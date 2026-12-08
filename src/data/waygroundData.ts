export interface NavLinkItem {
  label: string;
  href: string;
  hasNested?: boolean;
  nestedKey?: string;
}

export interface NavColumn {
  overline: string;
  items: NavLinkItem[];
  secondaryOverline?: string;
  secondaryItems?: NavLinkItem[];
  footerLink?: NavLinkItem;
}

export type BentoVisualKey =
  | 'delivery-modes'
  | 'bodha-engagement'
  | 'nep-question-types'
  | 'paper-scan'
  | 'trust-common-assessments'
  | 'curriculum-banks'
  | 'principal-whatsapp-reports';

export type PlatformVisualKey =
  | 'ai-ncert-pdf'
  | 'ai-bhasha-adapt'
  | 'ai-nep-items'
  | 'ai-board-practice'
  | 'assess-trust-rollup'
  | 'assess-game-vs-exam'
  | 'assess-focus-integrity'
  | 'assess-board-blueprints'
  | 'hw-paper-scan-batch'
  | 'hw-whatsapp-parent'
  | 'hw-bhasha-home'
  | 'hw-friday-revision'
  | 'acc-readaloud-dyslexia'
  | 'acc-leveled-passage'
  | 'acc-22-bhasha'
  | 'acc-calm-focus'
  | 'pres-bilingual-slides'
  | 'pres-live-pulse'
  | 'pres-smartboard-async'
  | 'pres-deck-to-flashcards'
  | 'vid-interactive-checks'
  | 'vid-ai-pause-points'
  | 'vid-diksha-flipped'
  | 'vid-timestamp-mastery'
  | 'fc-auto-recall'
  | 'fc-textbook-snap'
  | 'fc-bhasha-audio'
  | 'fc-formula-mastery';

export type SubjectVisualKey =
  | 'math'
  | 'science'
  | 'english'
  | 'social-science'
  | 'ai-coding'
  | 'board-prep'
  | 'reading'
  | 'indian-languages'
  | 'writing'
  | 'primary-fln';

export type EducatorPortraitKey =
  | 'meenakshi'
  | 'ananya'
  | 'karthik'
  | 'priya'
  | 'deepak'
  | 'kavitha';

export interface PlatformCard {
  caption: string;
  visualKey: PlatformVisualKey;
  alt: string;
}

export interface PlatformTab {
  id: string;
  label: string;
  cards: [PlatformCard, PlatformCard, PlatformCard, PlatformCard];
}

export interface StudentNote {
  name: string;
  meta: string;
  badge: string;
  quote: string;
  highlight: string;
  tone: 'lavender' | 'sky' | 'turmeric';
  tilt: number;
}

export interface TeacherQuote {
  name: string;
  role: string;
  quote: string;
  portraitKey: EducatorPortraitKey;
  schoolBadge: string;
  impactMetric: string;
}

export interface SubjectCard {
  id: string;
  title: string;
  boardTag: string;
  bgColor: string;
  span: 1 | 2;
  visualKey: SubjectVisualKey;
  href: string;
  arrowType?: 'diagonal' | 'right';
}

export interface IndianSchoolItem {
  name: string;
  shortCode: string;
  accent: string;
}

export interface LibraryActivitySample {
  id: string;
  title: string;
  board: string;
  classLevel: string;
  subject: string;
  formatTag: string;
  languages: string;
  questionCount: number;
  supportsPaperScan: boolean;
}

export const BRAND_POSTER_IMAGE = '/assets/arivam-brand-poster.png';
export const INDIA_IMPACT_IMAGE = '/assets/arivam-india-impact.png';

export const CANVA_DECK_URL = 'https://canva.link/73w647tnh0wahxn';

export const ARIVAM_PALETTE_SWATCHES = [
  { name: 'Mysore Indigo', hex: '#0E1A2B' },
  { name: 'Kumkum Vermilion', hex: '#C93B14' },
  { name: 'Saffron Oli', hex: '#FF6B2B' },
  { name: 'Sandstone Oat', hex: '#F6F2E6' },
  { name: 'Peacock Teal', hex: '#14B8A6' },
  { name: 'Turmeric Gold', hex: '#F3DF6D' },
];

export const EDUCATOR_DROPDOWN: NavColumn[] = [
  {
    overline: 'Classroom Tools',
    items: [
      { label: 'Live Smartboard & Game Modes', href: '#capabilities' },
      { label: '22-Language Bhasha & Supports', href: '#what-sets-apart' },
      { label: 'NEP Competency Math & Science', href: '#subjects' },
    ],
    secondaryOverline: 'Apps & Offline Tools',
    secondaryItems: [
      { label: 'Teacher Paper-Scan App', href: '#capabilities' },
      { label: 'WhatsApp Homework & Parent Cards', href: '#platform-tools' },
    ],
  },
  {
    overline: 'AI Tools',
    items: [
      { label: 'Arivam Bhasha AI Studio', href: '#platform-tools' },
      { label: 'AI Generators', href: '#ai-generators', hasNested: true, nestedKey: 'ai-generators' },
    ],
    footerLink: { label: 'NEP 2020 CPD Certified Educator', href: '#trust-impact' },
  },
];

export const AI_GENERATOR_NESTED: NavColumn = {
  overline: 'AI Generator',
  items: [
    { label: 'NCERT Chapter-to-Quiz Maker', href: '#platform-tools' },
    { label: 'Assertion–Reason & Case Generator', href: '#platform-tools' },
    { label: 'Bilingual Slide Deck Maker', href: '#platform-tools' },
    { label: 'NEP Competency Rubric Maker', href: '#platform-tools' },
    { label: 'Step-by-Step Math Generator', href: '#platform-tools' },
    { label: 'NCF-SE Unit Plan Generator', href: '#platform-tools' },
    { label: 'NIPUN FLN Worksheet Maker', href: '#platform-tools' },
    { label: 'Printable Paper-Scan Sheet Maker', href: '#platform-tools' },
  ],
};

export const SCHOOLS_DROPDOWN: NavColumn[] = [
  {
    overline: 'For Schools & Trusts',
    items: [
      { label: 'Why Arivam for Indian Schools', href: '#what-sets-apart' },
      { label: 'DIKSHA, UDISE+ & Classroom Sync', href: '#trust-impact' },
    ],
  },
  {
    overline: 'Solutions',
    items: [
      { label: 'Multi-Campus Common Assessments', href: '#capabilities' },
      { label: 'NCERT / CBSE / ICSE / SCERT Banks', href: '#capabilities' },
      { label: 'Device-Free Paper-Scan Grading', href: '#capabilities' },
      { label: 'CBSE AI & Coding Literacy', href: '#subjects' },
      { label: 'NIPUN Bharat Foundational FLN', href: '#subjects' },
      { label: '50-Hr NEP Teacher Enablement', href: '#trust-impact' },
    ],
  },
  {
    overline: 'Evidence & Governance',
    items: [
      { label: 'DPDP Act 2023 Privacy Center', href: '#privacy' },
      { label: 'NCF-SE & PARAKH Alignment', href: '#evidence' },
      { label: 'Indian School Case Studies', href: '#evidence' },
    ],
  },
];

export const RESOURCES_DROPDOWN: NavColumn[] = [
  {
    overline: 'Resources',
    items: [
      { label: 'Sahodaya & Principal Roundtables', href: '#trust-impact' },
      { label: 'NEP 2020 Competency Workshops', href: '#trust-impact' },
    ],
  },
  {
    overline: 'Library',
    items: [
      { label: 'Browse NCERT & State Boards', href: '#subjects' },
      { label: 'Printable Scan Worksheets', href: '#capabilities' },
      { label: 'Bilingual Teaching Guides', href: '#platform-tools' },
    ],
  },
];

export const HERO_STATS = [
  {
    topLabel: 'Scheduled Indian',
    value: '22',
    bottomLabel: 'languages with live Bhasha AI switching',
  },
  {
    topLabel: 'Built-in inclusive',
    value: '20+',
    bottomLabel: 'accommodations & audio supports',
  },
  {
    topLabel: 'Extra student',
    value: 'Zero',
    bottomLabel: 'devices needed with Paper Scan',
  },
];

export const INDIAN_SCHOOL_NETWORKS: IndianSchoolItem[] = [
  { name: 'Kendriya Vidyalaya', shortCode: 'KV', accent: '#C93B14' },
  { name: 'Delhi Public School', shortCode: 'DPS', accent: '#0F766E' },
  { name: 'DAV Schools', shortCode: 'DAV', accent: '#0E1A2B' },
  { name: 'Bharatiya Vidya Bhavan', shortCode: 'BVB', accent: '#B45309' },
  { name: 'PSBB Chennai', shortCode: 'PSBB', accent: '#C93B14' },
  { name: 'Chinmaya Vidyalaya', shortCode: 'CV', accent: '#0F766E' },
  { name: 'Navodaya Vidyalaya', shortCode: 'JNV', accent: '#0E1A2B' },
  { name: 'Podar Education', shortCode: 'POD', accent: '#C93B14' },
  { name: 'Amrita Vidyalayam', shortCode: 'AV', accent: '#7C2D12' },
  { name: 'TVS Academy Madurai', shortCode: 'TVS', accent: '#0F766E' },
  { name: 'Ryan International', shortCode: 'RYN', accent: '#0E1A2B' },
  { name: 'Army Public Schools', shortCode: 'APS', accent: '#C93B14' },
];

export const INSIGHT_STEPS = [
  {
    number: '1',
    lead: 'A teacher',
    rest: " turns today's NCERT or State Board chapter into a 5-minute smartboard check or printed Paper-Scan quiz—spotting misconceptions before the period ends.",
  },
  {
    number: '2',
    lead: 'Every learner',
    rest: ' tackles the same grade-level competency with live Bhasha hints (Tamil, Hindi, Marathi & 19 more), read-aloud pacing, and calm second chances—building real bodha, never ratta.',
  },
  {
    number: '3',
    lead: 'Principals & HoDs',
    rest: ' track chapter-wise board readiness across every section weeks before Half-Yearly or Pre-Board exams arrive.',
  },
  {
    number: '4',
    lead: 'School trusts & parents',
    rest: ' stay aligned with multi-campus Common Assessments for leadership and clear bilingual WhatsApp progress summaries for families.',
  },
];

export const CAPABILITY_CARDS = {
  row1: [
    {
      title: 'One chapter, four classroom modes',
      description:
        'Run it live on a classroom smartboard, assign low-bandwidth home revision, hand out leveled printouts, or auto-grade with Teacher Paper Scan—every score feeds one register.',
      visualKey: 'delivery-modes' as BentoVisualKey,
      alt: 'Arivam weekly chapter workflow spanning smartboard live quiz, WhatsApp homework, and Friday Paper Scan check',
    },
    {
      title: 'Conceptual bodha over rote ratta',
      description:
        'Game-energy checks, calm second tries, and 22-language Bhasha supports keep regional- and English-medium sections engaged so teachers see true understanding.',
      visualKey: 'bodha-engagement' as BentoVisualKey,
      alt: 'NCERT Class 7 Light and Reflection check with Tamil, Hindi, and English Bhasha switcher plus Read Aloud',
    },
  ],
  row2: [
    {
      title: '20+ NEP 2020 & board competency formats',
      description:
        'Practice Assertion–Reason, Case-Based Passages, Diagram Hotspots, Step-by-Step Math, Graphing, and Bhasha Voice Replies aligned to CBSE, ICSE, and State SCERT blueprints.',
      visualKey: 'nep-question-types' as BentoVisualKey,
      alt: 'Six NEP 2020 competency formats including Assertion-Reason, Case-Based, Hotspot, and Bhasha Voice',
    },
    {
      title: 'Assess on paper, auto-grade by phone scan',
      description:
        'Print Arivam QR/OMR response cards or differentiated worksheets and scan a 40-student class in under 90 seconds with the Teacher App—zero student devices required.',
      visualKey: 'paper-scan' as BentoVisualKey,
      alt: 'Arivam Teacher phone scanner grading 40 printed student response sheets in 84 seconds',
      hasLearnMore: true,
    },
  ],
  row3: {
    title: 'Multi-campus Common Assessments for trusts & Sahodayas',
    description:
      'Compare competency mastery across campuses, sections, and learning outcomes while keeping every benchmark score linked to the daily classwork that built it.',
    visualKey: 'trust-common-assessments' as BentoVisualKey,
    alt: 'Multi-campus Indian school trust mastery dashboard across PSBB, DPS, KV, and Bhavans campuses',
  },
  row4: [
    {
      title: 'Official NCERT, CBSE, ICSE & State SCERT Banks',
      description:
        'Ready-to-run chapter banks for Classes 1–12 across NCERT, CBSE, ICSE, Tamil Nadu Samacheer, Maharashtra SSC, Karnataka KSEAB, and NIPUN Bharat FLN.',
      visualKey: 'curriculum-banks' as BentoVisualKey,
      isCustomLibraryUi: true,
    },
    {
      title: 'Actionable reports & WhatsApp parent summaries',
      description:
        'View misconception heatmaps per chapter, monitor Pre-Board readiness across cohorts, and share effortless bilingual progress summaries with parents.',
      visualKey: 'principal-whatsapp-reports' as BentoVisualKey,
      alt: 'Principal competency dashboard paired with bilingual WhatsApp parent summary card',
    },
  ],
};

export const PLATFORM_TABS: PlatformTab[] = [
  {
    id: 'ai',
    label: 'Bhasha AI',
    cards: [
      {
        caption: 'Turn any NCERT, CBSE, ICSE, or State SCERT PDF chapter into an interactive lesson in 20 seconds',
        visualKey: 'ai-ncert-pdf',
        alt: 'NCERT PDF chapter uploaded into Arivam AI Studio generating competency items and slides',
      },
      {
        caption: 'Adapt activities across 22 scheduled Indian languages while keeping math & science notation crisp',
        visualKey: 'ai-bhasha-adapt',
        alt: '22-language Bhasha AI toggle translating items seamlessly into Tamil, Hindi, Marathi, and Telugu',
      },
      {
        caption: 'Generate Assertion–Reason, Case-Based, and HOTS items calibrated to board exam blueprints',
        visualKey: 'ai-nep-items',
        alt: 'Arivam AI generating Assertion-Reason and Case-Based questions from chapter outcomes',
      },
      {
        caption: 'Create tiered remedial bridges and Olympiad stretch sets from the exact same chapter',
        visualKey: 'ai-board-practice',
        alt: 'Differentiated Foundation, Board Mastery, and Olympiad challenge practice generator',
      },
    ],
  },
  {
    id: 'assessments',
    label: 'Competency Tests',
    cards: [
      {
        caption: 'Run Common Assessments across campuses and sections, rolled up by teacher, school, and learning outcome',
        visualKey: 'assess-trust-rollup',
        alt: 'Campus and section competency rollup dashboard for school leaders',
      },
      {
        caption: 'Switch between joyful smartboard Quiz Mode and distraction-free Pre-Board Exam Mode in one click',
        visualKey: 'assess-game-vs-exam',
        alt: 'Toggle between Smartboard Quiz Mode and Pre-Board Exam Mode',
      },
      {
        caption: 'Preserve academic integrity with focus lock, shuffled assertion sets, and review logs',
        visualKey: 'assess-focus-integrity',
        alt: 'Focus safeguard and integrity monitor during online school assessments',
      },
      {
        caption: 'Build year-round fluency in CBSE, ICSE, and State Board competency item formats',
        visualKey: 'assess-board-blueprints',
        alt: 'Board blueprint weightage tracker covering Case-Based, Assertion-Reason, and Short Answer items',
      },
    ],
  },
  {
    id: 'homework',
    label: 'Paper Scan & Homework',
    cards: [
      {
        caption: 'Print zero-device Paper-Scan cards and grade an entire 40-student class with one phone camera sweep',
        visualKey: 'hw-paper-scan-batch',
        alt: 'Mobile Paper Scan grading batch showing 40 printed response sheets captured in 84 seconds',
      },
      {
        caption: 'Send low-bandwidth revision links and bilingual progress cards directly on WhatsApp',
        visualKey: 'hw-whatsapp-parent',
        alt: 'WhatsApp Parent Summary preview in Tamil and English showing chapter mastery',
      },
      {
        caption: 'Bhasha translations, audio read-aloud, and step hints stay enabled when students revise at home',
        visualKey: 'hw-bhasha-home',
        alt: 'At-home self-paced practice with bilingual hints and read-aloud active',
      },
      {
        caption: 'Spot which formula or NCERT concept stumped the section before morning assembly begins',
        visualKey: 'hw-friday-revision',
        alt: 'Morning assembly misconception briefing showing top missed question steps',
      },
    ],
  },
  {
    id: 'accommodations',
    label: 'Learner Supports',
    cards: [
      {
        caption: 'Natural read-aloud pacing and dyslexia-friendly spacing come built into every classroom activity',
        visualKey: 'acc-readaloud-dyslexia',
        alt: 'Read-aloud waveform paired with dyslexia-friendly letter spacing toggle',
      },
      {
        caption: 'Simplify passage vocabulary without diluting grade-level NCERT science or history rigor',
        visualKey: 'acc-leveled-passage',
        alt: 'Leveled comprehension switcher keeping core scientific concept intact',
      },
      {
        caption: 'Regional- and English-medium students solve together with instant Tamil, Hindi, Marathi & Telugu aids',
        visualKey: 'acc-22-bhasha',
        alt: 'Parallel regional script glossary inside an English-medium science task',
      },
      {
        caption: 'Calm Focus Mode reduces visual noise for neurodiverse learners, honoring RPwD Act & WCAG 2.1 AA',
        visualKey: 'acc-calm-focus',
        alt: 'Distraction-free single-question focus workspace adhering to WCAG 2.1 AA',
      },
    ],
  },
  {
    id: 'presentations',
    label: 'Interactive Slides',
    cards: [
      {
        caption: 'Display live bilingual terminology subtitles right alongside your English classroom slide deck',
        visualKey: 'pres-bilingual-slides',
        alt: 'Smartboard slide displaying dual English and Tamil scientific terms',
      },
      {
        caption: 'Embed a 30-second Assertion–Reason pulse check inside any slide before introducing the next topic',
        visualKey: 'pres-live-pulse',
        alt: 'In-slide pulse poll showing live section responses',
      },
      {
        caption: 'Run interactively on the classroom board or share a 4G-light self-paced link for absent learners',
        visualKey: 'pres-smartboard-async',
        alt: 'Smartboard presentation synced with asynchronous student mobile replay',
      },
      {
        caption: 'Repurpose Monday’s teaching deck into Wednesday’s flashcards and Friday’s Paper-Scan check',
        visualKey: 'pres-deck-to-flashcards',
        alt: 'Single lesson source repurposed into flashcards and Friday scan worksheet',
      },
    ],
  },
  {
    id: 'videos',
    label: 'Explainer Videos',
    cards: [
      {
        caption: 'Layer interactive check-ins onto DIKSHA, NCERT e-Pathshala, or teacher-recorded explainer clips',
        visualKey: 'vid-interactive-checks',
        alt: 'Explainer video timeline with embedded Arivam comprehension checkpoints',
      },
      {
        caption: 'Arivam AI marks concept transitions automatically and drafts bilingual pause-and-think questions',
        visualKey: 'vid-ai-pause-points',
        alt: 'AI-detected pause markers with editable Hindi and English check questions',
      },
      {
        caption: 'Flip lab briefings and derivations before school so classroom time stays focused on hands-on inquiry',
        visualKey: 'vid-diksha-flipped',
        alt: 'Flipped lab briefing assignment with completion tracking',
      },
      {
        caption: 'See which exact timestamp confused students so you revisit only that 90-second concept in class',
        visualKey: 'vid-timestamp-mastery',
        alt: 'Timestamp struggle heatmap highlighting rewind spikes',
      },
    ],
  },
  {
    id: 'flashcards',
    label: 'Active Flashcards',
    cards: [
      {
        caption: 'Convert any NCERT quiz, unit test, or classroom slide deck into spaced-recall flashcards instantly',
        visualKey: 'fc-auto-recall',
        alt: 'One-click flashcard deck generated from Class 10 Carbon Compounds unit check',
      },
      {
        caption: 'Snap a photo of handwritten board notes or a textbook diagram to create study cards in seconds',
        visualKey: 'fc-textbook-snap',
        alt: 'Handwritten formula sheet converted to digital spaced-repetition cards',
      },
      {
        caption: 'Bhasha voice definitions and clean spacing make vocabulary & theorem revision joyful at home',
        visualKey: 'fc-bhasha-audio',
        alt: 'Flashcard showing formula front and Tamil audio definition back',
      },
      {
        caption: 'Track theorem & chemical-equation retention ahead of Pre-Boards, Olympiads, and unit tests',
        visualKey: 'fc-formula-mastery',
        alt: 'Formula retention tracker across Periodic Classification and Trigonometry',
      },
    ],
  },
];

export const STUDENT_NOTES: StudentNote[] = [
  {
    name: 'Pranav S.',
    meta: 'Class 7 • Chennai • CBSE',
    badge: 'Bhasha Tamil + EN',
    quote:
      '“Earlier I used to by-heart Science definitions without knowing why. With Arivam’s Tamil keyword hints and second-try clues, Photosynthesis and Food Webs finally click in my head.”',
    highlight: 'Tamil keyword hints & second-try clues',
    tone: 'lavender',
    tilt: -2.4,
  },
  {
    name: 'Ananya K.',
    meta: 'Class 9 • Pune • NCERT & SSC',
    badge: 'Paper Scan + Calm Mode',
    quote:
      '“Our class does not carry phones, so our teacher prints Arivam scan sheets. Within two minutes of scanning everyone’s cards, we see which Physics numerical step needed another look—no fear of red marks.”',
    highlight: 'Paper Scan with zero student phones',
    tone: 'sky',
    tilt: 0.8,
  },
  {
    name: 'Rohan M.',
    meta: 'Class 6 • Bengaluru • ICSE',
    badge: 'Read Aloud + Flashcards',
    quote:
      '“Word problems always stressed me out during timed drills. Turn-on Read Aloud plus ten minutes of evening Arivam flashcards helps me solve Fractions at my own calm speed.”',
    highlight: 'Read Aloud & calm evening flashcards',
    tone: 'turmeric',
    tilt: 2.2,
  },
];

export const TEACHER_QUOTES: TeacherQuote[] = [
  {
    name: 'Meenakshi Sundaram',
    role: 'Academic Coordinator • Chennai, Tamil Nadu',
    schoolBadge: 'Bilingual Samacheer & CBSE • 1,400+ Students',
    impactMetric: '84s Paper Scan for 40-student class',
    quote:
      '“Arivam feels built for a real Indian staffroom. Our Tamil-medium and English-medium sections solve the same Class 8 Science chapter together, and Paper Scan saves teachers hours of weekend paper checking.”',
    portraitKey: 'meenakshi',
  },
  {
    name: 'Ananya Deshmukh',
    role: 'Middle School Science Lead • Pune, Maharashtra',
    schoolBadge: 'CBSE Competency Pilot • Classes 6–8',
    impactMetric: '96% completion on Assertion–Reason checks',
    quote:
      '“NCERT concepts are rich, but rote chapter tests lose curious children fast. In Arivam I upload a textbook PDF and get interactive diagram hotspots and Assertion–Reason items in 20 seconds—pure bodha, zero ratta.”',
    portraitKey: 'ananya',
  },
  {
    name: 'Karthik Subramanian',
    role: 'Senior Secondary Mathematics • Bengaluru, Karnataka',
    schoolBadge: 'Pre-Board & JEE Foundation • Classes 10–12',
    impactMetric: '+19% case-based math accuracy',
    quote:
      '“Instead of copying solved sums silently off the board, every section tests quadratic roots live and gets targeted step-by-step practice at home with full equation clarity.”',
    portraitKey: 'karthik',
  },
  {
    name: 'Priya Nair',
    role: 'Class 6 English & Humanities • Kochi, Kerala',
    schoolBadge: 'ICSE Inclusive Classroom • Mixed Reading Levels',
    impactMetric: '100% participation with Read Aloud',
    quote:
      '“Because leveled passages, dyslexia-friendly spacing, and Malayalam glossaries run inside the same assignment, shy readers raise their hands alongside the fastest finishers.”',
    portraitKey: 'priya',
  },
  {
    name: 'Deepak Kulkarni',
    role: 'High School Physics • Hyderabad, Telangana',
    schoolBadge: 'State & CBSE Trust • 6 Campuses',
    impactMetric: 'WhatsApp updates in Telugu, Hindi & EN',
    quote:
      '“Seeing immediately which ray-optics step tripped up half the class lets me reteach in the same 40-minute period—and parents appreciate clear bilingual WhatsApp summaries before PTM.”',
    portraitKey: 'deepak',
  },
  {
    name: 'Kavitha Krishnan',
    role: 'Primary NIPUN FLN Lead • Coimbatore, Tamil Nadu',
    schoolBadge: 'Classes 1–5 Foundational Literacy & Numeracy',
    impactMetric: 'Zero screens needed for primary checks',
    quote:
      '“For Classes 2 and 3, we run playful oral picture prompts on one smartboard or print illustrated Paper-Scan sheets. Parents love seeing foundational reading milestones grow week by week.”',
    portraitKey: 'kavitha',
  },
];

export const SUBJECT_CARDS: SubjectCard[] = [
  {
    id: 'math',
    title: 'Mathematics',
    boardTag: 'NCERT • CBSE • ICSE',
    bgColor: '#F3DF6D',
    span: 2,
    visualKey: 'math',
    href: '#platform-tools',
  },
  {
    id: 'science',
    title: 'Science',
    boardTag: 'Physics • Chem • Bio',
    bgColor: '#FFB98A',
    span: 2,
    visualKey: 'science',
    href: '#platform-tools',
  },
  {
    id: 'ela',
    title: 'English & Grammar',
    boardTag: 'Prose • Grammar',
    bgColor: '#C9BDF2',
    span: 1,
    visualKey: 'english',
    href: '#platform-tools',
  },
  {
    id: 'social-studies',
    title: 'Social Science',
    boardTag: 'History • Civics • Geo',
    bgColor: '#8BE4D8',
    span: 1,
    visualKey: 'social-science',
    href: '#platform-tools',
    arrowType: 'right',
  },
  {
    id: 'cte',
    title: 'AI, Coding & Skills',
    boardTag: 'CBSE Skill Modules',
    bgColor: '#C9BDF2',
    span: 2,
    visualKey: 'ai-coding',
    href: '#platform-tools',
  },
  {
    id: 'test-prep',
    title: 'Board Exam Prep',
    boardTag: 'Class 10 & 12 HOTS',
    bgColor: '#F3DF6D',
    span: 1,
    visualKey: 'board-prep',
    href: '#platform-tools',
  },
  {
    id: 'reading',
    title: 'Reading Fluency',
    boardTag: 'Leveled + Audio',
    bgColor: '#FFB98A',
    span: 1,
    visualKey: 'reading',
    href: '#platform-tools',
  },
  {
    id: 'foreign-language',
    title: 'Indian Languages',
    boardTag: '22 Bhasha Banks',
    bgColor: '#FFB98A',
    span: 2,
    visualKey: 'indian-languages',
    href: '#platform-tools',
  },
  {
    id: 'writing',
    title: 'Analytical Writing',
    boardTag: 'Case & Long Answers',
    bgColor: '#8BE4D8',
    span: 1,
    visualKey: 'writing',
    href: '#platform-tools',
  },
  {
    id: 'elementary',
    title: 'Primary (NIPUN FLN)',
    boardTag: 'Classes 1–5',
    bgColor: '#F3DF6D',
    span: 2,
    visualKey: 'primary-fln',
    href: '#platform-tools',
  },
];

export const LIBRARY_SAMPLE_ACTIVITIES: LibraryActivitySample[] = [
  {
    id: 'lib-1',
    title: 'Chapter 10: Light, Reflection & Spherical Mirrors (Ray Hotspot)',
    board: 'NCERT • CBSE',
    classLevel: 'Class 10',
    subject: 'Science',
    formatTag: 'Assertion–Reason + Diagram',
    languages: 'EN • தமிழ் • हिन्दी',
    questionCount: 14,
    supportsPaperScan: true,
  },
  {
    id: 'lib-2',
    title: 'Quadratic Equations & Real-World Revenue Cases',
    board: 'CBSE / ICSE',
    classLevel: 'Class 10',
    subject: 'Mathematics',
    formatTag: 'Case-Based + Step Math',
    languages: 'EN • ಕನ್ನಡ • मराठी',
    questionCount: 12,
    supportsPaperScan: true,
  },
  {
    id: 'lib-3',
    title: 'Nutrition in Plants & Ecosystem Food Webs',
    board: 'NCERT / TN SCERT',
    classLevel: 'Class 7',
    subject: 'Science',
    formatTag: 'Interactive Slides + Quiz',
    languages: 'EN • தமிழ் • తెలుగు',
    questionCount: 10,
    supportsPaperScan: true,
  },
  {
    id: 'lib-4',
    title: 'Sangam Literature, Thirukkural & Classical Meter',
    board: 'TN Samacheer Kalvi',
    classLevel: 'Class 9',
    subject: 'Indian Languages',
    formatTag: 'Bhasha Audio + Flashcards',
    languages: 'தமிழ் • EN',
    questionCount: 16,
    supportsPaperScan: true,
  },
  {
    id: 'lib-5',
    title: 'The Making of the Indian Constitution & Fundamental Rights',
    board: 'NCERT Civics',
    classLevel: 'Class 8',
    subject: 'Social Science',
    formatTag: 'Case Study + Timeline',
    languages: 'EN • हिन्दी • বাংলা',
    questionCount: 11,
    supportsPaperScan: true,
  },
  {
    id: 'lib-6',
    title: 'Python Loops, Conditionals & Ethical AI Scenarios',
    board: 'CBSE Skill Code 417',
    classLevel: 'Class 9',
    subject: 'AI, Coding & Skills',
    formatTag: 'Code Trace + Scenario',
    languages: 'EN • தமிழ்',
    questionCount: 15,
    supportsPaperScan: false,
  },
  {
    id: 'lib-7',
    title: 'NIPUN Bharat: Place Value, Coin Sums & Picture Stories',
    board: 'NIPUN FLN • NCERT',
    classLevel: 'Class 3',
    subject: 'Primary (NIPUN FLN)',
    formatTag: 'Audio Read-Aloud + Print',
    languages: 'EN • हिन्दी • தமிழ் • मराठी',
    questionCount: 8,
    supportsPaperScan: true,
  },
  {
    id: 'lib-8',
    title: 'Class 10 Pre-Board Competency Mock: Science + Math Mixed',
    board: 'CBSE PARAKH Pattern',
    classLevel: 'Class 10',
    subject: 'Board Exam Prep',
    formatTag: 'Full HOTS + Rubric',
    languages: 'EN • हिन्दी • தமிழ்',
    questionCount: 25,
    supportsPaperScan: true,
  },
  {
    id: 'lib-9',
    title: 'Active Voice, Clauses & Unseen Passage Evidence Finder',
    board: 'ICSE / CBSE',
    classLevel: 'Class 6',
    subject: 'English & Grammar',
    formatTag: 'Leveled Passage + Highlights',
    languages: 'EN',
    questionCount: 12,
    supportsPaperScan: true,
  },
  {
    id: 'lib-10',
    title: 'Structuring Analytical Paragraphs & Assertion Arguments',
    board: 'CBSE Competency',
    classLevel: 'Class 8',
    subject: 'Analytical Writing',
    formatTag: 'AI Rubric + Peer Models',
    languages: 'EN • हिन्दी',
    questionCount: 9,
    supportsPaperScan: false,
  },
];

export const FOOTER_COLUMNS = {
  col1: [
    { label: 'Schools & Trusts', href: '#what-sets-apart' },
    { label: 'NEP 2020 & PARAKH Evidence', href: '#evidence' },
    { label: 'Brand Studio', href: '#brand-studio' },
    { label: 'About Arivam', href: '#top' },
    { label: 'Sahodaya Workshops', href: '#trust-impact' },
    { label: 'Educator Help Center', href: '#privacy' },
  ],
  col2: [
    { label: 'Terms of Service', href: '#privacy' },
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'DPDP Privacy Center', href: '#privacy' },
    { label: 'Careers in India', href: '#top' },
    { label: 'Press & Media Kit', href: '#brand-studio' },
  ],
};

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ta', label: 'தமிழ் (Tamil)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
  { code: 'sa', label: 'संस्कृतम् (Sanskrit)' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', label: 'മലയാളം (Malayalam)' },
  { code: 'mr', label: 'मराठी (Marathi)' },
  { code: 'bn', label: 'বাংলা (Bengali)' },
];
