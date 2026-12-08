import React from 'react';
import type {
  BentoVisualKey,
  EducatorPortraitKey,
  PlatformVisualKey,
  StudentNote,
  SubjectVisualKey,
  TeacherQuote,
} from '../data/waygroundData';
import { CheckIcon, SparkleIcon } from './Icons';
import './ArivamFeatureVisuals.css';

/* -------------------------------------------------------------------------- */
/* 1. Capabilities Bento Visuals (7 India-first workflows)                    */
/* -------------------------------------------------------------------------- */

export const ArivamBentoVisual: React.FC<{ visualKey: BentoVisualKey }> = ({ visualKey }) => {
  switch (visualKey) {
    case 'delivery-modes':
      return (
        <div className="afv-card-shell" aria-label="One chapter delivered across four classroom modes">
          <div className="afv-shell-head">
            <span className="afv-shell-title">
              <SparkleIcon size={14} />
              <span>Class 7B • Acids, Bases &amp; Salts</span>
            </span>
            <span className="afv-chip afv-chip--teal">1 Source &bull; 4 Modes</span>
          </div>
          <div className="afv-mode-grid">
            <div className="afv-mode-tile">
              <span className="afv-mode-day">Monday</span>
              <strong className="afv-mode-name">Smartboard Live</strong>
              <span className="afv-mode-meta">38/38 joined in class</span>
            </div>
            <div className="afv-mode-tile">
              <span className="afv-mode-day">Wednesday</span>
              <strong className="afv-mode-name">WhatsApp Revision</strong>
              <span className="afv-mode-meta">Self-paced + hints</span>
            </div>
            <div className="afv-mode-tile">
              <span className="afv-mode-day">Friday</span>
              <strong className="afv-mode-name">Phone Paper Scan</strong>
              <span className="afv-mode-meta">Zero student screens</span>
            </div>
          </div>
          <div className="afv-sync-banner">
            <span>Unified Competency Register • NCERT 7.5A</span>
            <span className="afv-sync-pill">Auto-synced</span>
          </div>
        </div>
      );

    case 'bodha-engagement':
      return (
        <div className="afv-card-shell" aria-label="Bilingual NCERT question with Bhasha AI and Read Aloud">
          <div className="afv-shell-head">
            <span className="afv-shell-title">
              <span>Ch. 10 • Light &amp; Reflection</span>
            </span>
            <span className="afv-chip afv-chip--kumkum">Read Aloud + Hints On</span>
          </div>
          <div className="afv-bhasha-row">
            <span className="afv-lang-tag is-active">English</span>
            <span className="afv-lang-tag">தமிழ்</span>
            <span className="afv-lang-tag">हिन्दी</span>
            <span className="afv-lang-tag">मराठी</span>
          </div>
          <div className="afv-question-box">
            <p className="afv-q-stem">
              Why does a concave mirror converge sunlight onto one sharp focal spot on paper?
            </p>
            <span className="afv-q-sub">
              குழி ஆடி ஒளிக்கதிர்களை ஒரே குவியப் புள்ளியில் குவிப்பதால் வெப்பம் கூடுகிறது
            </span>
          </div>
          <div className="afv-bar-row">
            <span>Section Completion</span>
            <div className="afv-bar-track" aria-hidden="true">
              <div className="afv-bar-fill afv-bar-fill--teal" style={{ width: '96%' }} />
            </div>
            <strong className="tabular-nums">96% (38/40)</strong>
          </div>
        </div>
      );

    case 'nep-question-types': {
      const formats = [
        { code: 'A–R', title: 'Assertion & Reason', sample: 'Both A & R true; R explains A' },
        { code: 'CASE', title: 'Case-Based Passage', sample: '4-part real-life NCERT prompt' },
        { code: 'HOT', title: 'Diagram Hotspot', sample: 'Tap xylem tissue on stem' },
        { code: 'MATH', title: 'Step-by-Step Solver', sample: 'Partial credit on method' },
        { code: 'VOICE', title: 'Bhasha Voice Reply', sample: 'Answer in Tamil or Hindi' },
        { code: 'GRAPH', title: 'Plot & Categorize', sample: 'Compare linear slopes' },
      ];
      return (
        <div className="afv-card-shell" aria-label="NEP 2020 and CBSE competency question formats">
          <div className="afv-shell-head">
            <span className="afv-shell-title">
              <SparkleIcon size={14} />
              <span>NEP 2020 &amp; PARAKH Item Palette</span>
            </span>
            <span className="afv-chip afv-chip--gold">20+ Formats</span>
          </div>
          <div className="afv-type-grid">
            {formats.map((f) => (
              <div key={f.code} className="afv-type-tile">
                <span className="afv-type-badge">{f.code}</span>
                <strong className="afv-type-title">{f.title}</strong>
                <span className="afv-type-sample">{f.sample}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'paper-scan':
      return (
        <div className="afv-card-shell" aria-label="Device-free printed sheet and Teacher App scan preview">
          <div className="afv-shell-head">
            <span className="afv-shell-title">
              <span>Device-Free Paper Scan</span>
            </span>
            <span className="afv-chip afv-chip--teal">Works Offline Too</span>
          </div>
          <div className="afv-scan-split">
            <div className="afv-paper-sheet">
              <div>
                <div className="afv-mode-day">Printed Card &bull; Roll 14</div>
                <strong className="afv-mode-name">Aarav Sharma (7B)</strong>
              </div>
              <div className="afv-omr-row" aria-hidden="true">
                <span className="afv-omr-bubble">A</span>
                <span className="afv-omr-bubble is-filled">B</span>
                <span className="afv-omr-bubble">C</span>
                <span className="afv-omr-bubble">D</span>
              </div>
              <span className="afv-mode-meta">1 sheet/child • 1-sec capture</span>
            </div>
            <div className="afv-phone-frame">
              <span className="afv-mode-day" style={{ color: '#F3DF6D' }}>
                Arivam Teacher App
              </span>
              <div className="afv-phone-viewfinder">
                <strong>40 Sheets Graded in 84s</strong>
                <span>Class Mastery: 88% (+14% vs Unit 1)</span>
              </div>
              <span className="afv-mode-meta" style={{ color: 'rgba(246,242,230,0.82)' }}>
                Instant report saved to register
              </span>
            </div>
          </div>
        </div>
      );

    case 'trust-common-assessments': {
      const campuses = [
        { name: 'PSBB Nungambakkam (Chennai)', pct: 86 },
        { name: 'DPS Indiranagar (Bengaluru)', pct: 82 },
        { name: 'KV IIT Madras Campus', pct: 79 },
        { name: "Bhavan's Vidya Mandir (Kochi)", pct: 76 },
      ];
      return (
        <div className="afv-card-shell" aria-label="Multi-campus Indian school trust common assessment rollup">
          <div className="afv-shell-head">
            <span className="afv-shell-title">
              <span>Trust Common Assessment • Term 2 Competency</span>
            </span>
            <span className="afv-chip afv-chip--indigo">1,420 Learners Synced</span>
          </div>
          <div className="afv-campus-list">
            {campuses.map((c) => (
              <div key={c.name} className="afv-campus-row">
                <span>{c.name}</span>
                <div className="afv-bar-track" aria-hidden="true">
                  <div className="afv-bar-fill afv-bar-fill--teal" style={{ width: `${c.pct}%` }} />
                </div>
                <span className="afv-campus-pct tabular-nums">{c.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'principal-whatsapp-reports':
      return (
        <div className="afv-card-shell" aria-label="Principal dashboard and bilingual WhatsApp parent summary">
          <div className="afv-shell-head">
            <span className="afv-shell-title">
              <span>Principal Insights + Parent Updates</span>
            </span>
            <span className="afv-chip afv-chip--teal">WhatsApp Ready</span>
          </div>
          <div className="afv-tab-grid-2">
            <div className="afv-mini-stat">
              <strong>Pre-Board Readiness</strong>
              <span>Class 10 Math HOTS: 84% mastery across 4 sections</span>
            </div>
            <div className="afv-mini-stat">
              <strong>Top Gap to Reteach</strong>
              <span>Trigonometric Identities Step 3 (9 learners)</span>
            </div>
          </div>
          <div className="afv-sync-banner">
            <span>Parent Card Sent (தமிழ் / हिन्दी / EN) • 38 Families</span>
            <span className="afv-sync-pill">DPDP Safe</span>
          </div>
        </div>
      );

    case 'curriculum-banks':
    default:
      return (
        <div className="wg-arivam-bank-mockup" aria-label="Arivam Official Curriculum Banks preview">
          <div className="wg-bank-header">
            <span className="wg-bank-badge">
              <SparkleIcon size={14} />
              <span>Arivam Official Bank</span>
            </span>
            <span className="wg-bank-grade">Classes 1–12</span>
          </div>
          <div className="wg-bank-tags">
            <span className="is-active">NCERT &amp; CBSE</span>
            <span>ICSE</span>
            <span>TN Samacheer</span>
            <span>Maha SSC</span>
            <span>KSEAB</span>
            <span>NIPUN FLN</span>
          </div>
          <div className="wg-bank-rows">
            <div className="wg-bank-item">
              <span>Class 7 Science &bull; Heat, Light &amp; Mirrors</span>
              <span className="wg-bank-check">
                <CheckIcon size={13} /> Verified
              </span>
            </div>
            <div className="wg-bank-item">
              <span>Class 10 Math &bull; Quadratics Competency</span>
              <span className="wg-bank-check">
                <CheckIcon size={13} /> Verified
              </span>
            </div>
          </div>
        </div>
      );
  }
};

/* -------------------------------------------------------------------------- */
/* 2. Evidence Architecture Seal (#evidence in CapabilitiesBento)             */
/* -------------------------------------------------------------------------- */

export const ArivamEvidenceSeal: React.FC = () => (
  <div className="afv-evidence-seal" aria-label="NEP 2020, NCF-SE 2023, and PARAKH formative research seal">
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
      <circle cx="36" cy="36" r="33" stroke="#0E1A2B" strokeWidth="2.2" strokeDasharray="4 4" />
      <circle cx="36" cy="36" r="26" fill="#0E1A2B" />
      <circle cx="14" cy="14" r="3" fill="#C93B14" />
      <circle cx="58" cy="14" r="3" fill="#14B8A6" />
      <circle cx="14" cy="58" r="3" fill="#14B8A6" />
      <circle cx="58" cy="58" r="3" fill="#C93B14" />
      <path d="M36 17L47 45H40.5L36 32.5L31.5 45H25L36 17Z" fill="#FF6B2B" />
      <path d="M30 41H42L40 46H32L30 41Z" fill="#14B8A6" />
      <path d="M36 9C36 9 39.2 12.6 39.2 14.8C39.2 16.5 37.8 17.8 36 17.8C34.2 17.8 32.8 16.5 32.8 14.8C32.8 12.6 36 9 36 9Z" fill="#F3DF6D" />
    </svg>
    <span className="afv-evidence-overline">NEP 2020 &bull; NCF-SE 2023 &bull; PARAKH</span>
    <h3 className="afv-evidence-heading">Formative Retrieval &amp; Competency Research Architecture</h3>
    <div className="afv-evidence-pillars">
      <div className="afv-evidence-pillar">
        <strong>Bodha &gt; Ratta</strong>
        <span>Conceptual mastery</span>
      </div>
      <div className="afv-evidence-pillar">
        <strong>30+ Checks</strong>
        <span>Weekly low-stakes flow</span>
      </div>
      <div className="afv-evidence-pillar">
        <strong>Classes 1–12</strong>
        <span>22-Bhasha &amp; RPwD ready</span>
      </div>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* 3. What Sets Arivam Apart Visuals (Create, Inclusive Supports, WCAG Seal)  */
/* -------------------------------------------------------------------------- */

export const ArivamApartCreateVisual: React.FC = () => (
  <div className="afv-apart-panel" aria-label="Arivam Bhasha AI Studio activating NCERT PDFs in 20 seconds">
    <div className="afv-shell-head">
      <span className="afv-shell-title">
        <SparkleIcon size={15} />
        <span>Arivam Bhasha AI Studio</span>
      </span>
      <span className="afv-chip afv-chip--teal">20s Activation</span>
    </div>

    <div className="afv-source-box">
      <span className="afv-mode-day">Curriculum Source Uploaded</span>
      <strong className="afv-mode-name">NCERT_Class10_Ch11_Electricity.pdf</strong>
      <span className="afv-mode-meta">Mapped to CBSE Competency + DIKSHA Topic ID #10-SCI-11</span>
    </div>

    <div className="afv-output-grid">
      <div className="afv-output-card">
        <strong>10 Items</strong>
        <span>Assertion–Reason &amp; Ohm&apos;s Law HOTS</span>
      </div>
      <div className="afv-output-card">
        <strong>Bilingual</strong>
        <span>Live EN + தமிழ் / हिन्दी slide deck</span>
      </div>
      <div className="afv-output-card">
        <strong>40 Cards</strong>
        <span>Printable Paper-Scan sheets ready</span>
      </div>
    </div>
  </div>
);

export const ArivamApartAccomVisual: React.FC = () => {
  const students = [
    { name: 'Aarav R.', task: 'Grade 8 • Force & Pressure', badge: 'தமிழ் + Read Aloud' },
    { name: 'Diya M.', task: 'Grade 8 • Force & Pressure', badge: 'मराठी + Leveled Text' },
    { name: 'Karthik V.', task: 'Grade 8 • Force & Pressure', badge: 'Dyslexia Type + Focus' },
    { name: 'Zoya K.', task: 'Grade 8 • Force & Pressure', badge: 'हिन्दी + Step Hints' },
  ];
  return (
    <div className="afv-apart-panel" aria-label="20+ inclusive learner accommodations running in one Indian classroom">
      <div className="afv-shell-head">
        <span className="afv-shell-title">
          <span>One Class &bull; Tailored Bhasha &amp; RPwD Supports</span>
        </span>
        <span className="afv-chip afv-chip--kumkum">20+ Accommodations</span>
      </div>
      <div className="afv-roster-list">
        {students.map((st) => (
          <div key={st.name} className="afv-roster-row">
            <div className="afv-roster-student">
              <strong>{st.name}</strong>
              <span>{st.task}</span>
            </div>
            <span className="afv-chip afv-chip--lavender">{st.badge}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ArivamWcagSeal: React.FC = () => (
  <div className="afv-wcag-seal" aria-label="WCAG 2.1 AA and RPwD Act inclusive standard verified">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#F3DF6D" strokeWidth="1.8" />
      <path d="M8 12.2l2.6 2.6L16.2 9" stroke="#14B8A6" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div className="afv-wcag-seal-text">
      <strong>WCAG 2.1 AA</strong>
      <span>RPwD Act Ready</span>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* 4. One Tool Tabs Visuals (28 crisp UI cards across 7 tabs)                 */
/* -------------------------------------------------------------------------- */

interface TabSpec {
  header: string;
  chip: string;
  chipTone: 'teal' | 'kumkum' | 'gold' | 'indigo' | 'lavender';
  rows: Array<{ label: string; value: string }>;
  progressLabel?: string;
  progressPct?: number;
}

const PLATFORM_VISUAL_MAP: Record<PlatformVisualKey, TabSpec> = {
  'ai-ncert-pdf': {
    header: 'PDF to Interactive Chapter',
    chip: 'NCERT / SCERT',
    chipTone: 'teal',
    rows: [
      { label: 'Class 8 Science • Crop Production PDF', value: '8 Qs + 6 Slides' },
      { label: 'Auto-tagged NEP 2020 Learning Outcomes', value: '18 sec' },
    ],
    progressLabel: 'Competency Alignment',
    progressPct: 98,
  },
  'ai-bhasha-adapt': {
    header: '22-Language Bhasha Engine',
    chip: 'தமிழ் • हिन्दी • తెలుగు',
    chipTone: 'kumkum',
    rows: [
      { label: 'Preserve Equations & SI Units Intact', value: 'v = u + at' },
      { label: 'Dual-Script Classroom View', value: 'Synced Live' },
    ],
  },
  'ai-nep-items': {
    header: 'NEP Higher-Order Generator',
    chip: 'CBSE Blueprint',
    chipTone: 'indigo',
    rows: [
      { label: 'Assertion (A) & Reason (R) Generator', value: '5 Ready' },
      { label: 'Real-World Indian Case Scenarios', value: '4 Ready' },
    ],
  },
  'ai-board-practice': {
    header: 'Differentiated Practice Tiers',
    chip: 'Classes 6–12',
    chipTone: 'gold',
    rows: [
      { label: 'Remedial Bridge Set • Concept Clarity', value: 'Tier 1' },
      { label: 'Pre-Board HOTS + Olympiad Stretch', value: 'Tier 3' },
    ],
  },
  'assess-trust-rollup': {
    header: 'Trust & Section Rollup',
    chip: '6 Campuses',
    chipTone: 'indigo',
    rows: [
      { label: 'Section 10A vs 10B Algebraic Fluency', value: '84% avg' },
      { label: 'Competency Mastery Benchmark', value: '+16% term' },
    ],
    progressLabel: 'Overall Trust Mastery',
    progressPct: 84,
  },
  'assess-game-vs-exam': {
    header: 'Adaptive Delivery Switch',
    chip: 'One Bank',
    chipTone: 'teal',
    rows: [
      { label: 'Smartboard Team Mode • Friday Energy', value: 'Active' },
      { label: 'Pre-Board Exam Mode • Strict Timer', value: '1 Click' },
    ],
  },
  'assess-focus-integrity': {
    header: 'Exam Focus Safeguards',
    chip: 'Anti-Malpractice',
    chipTone: 'kumkum',
    rows: [
      { label: 'Shuffled Options & Randomized Numericals', value: 'On' },
      { label: 'Tab-Switch & Fullscreen Audit Trail', value: 'Zero flags' },
    ],
  },
  'assess-board-blueprints': {
    header: 'Board Pattern Weightage',
    chip: 'CBSE • ICSE',
    chipTone: 'gold',
    rows: [
      { label: '50% Competency-Focused Questions', value: 'Mapped' },
      { label: 'Constructed & Short-Answer Rubrics', value: 'Included' },
    ],
  },
  'hw-paper-scan-batch': {
    header: 'Batch Paper-Scan Queue',
    chip: 'Zero Student Phones',
    chipTone: 'teal',
    rows: [
      { label: 'Class 7B • 40 Printed Sheets Scanned', value: '84 sec' },
      { label: 'Instant OMR + Short-Key Recognition', value: '100% captured' },
    ],
    progressLabel: 'Batch Sync Progress',
    progressPct: 100,
  },
  'hw-whatsapp-parent': {
    header: 'WhatsApp Parent Card',
    chip: 'Bilingual',
    chipTone: 'teal',
    rows: [
      { label: 'தமிழ் + English Weekly Strength Digest', value: 'Delivered' },
      { label: 'No extra parent app install required', value: 'Direct link' },
    ],
  },
  'hw-bhasha-home': {
    header: 'Supports Travel Home',
    chip: '4G Light',
    chipTone: 'lavender',
    rows: [
      { label: 'Read-Aloud Audio + Step Hints', value: 'Enabled' },
      { label: 'Works smoothly on shared family phones', value: '< 2 MB' },
    ],
  },
  'hw-friday-revision': {
    header: '8:00 AM Assembly Brief',
    chip: 'Auto-Triage',
    chipTone: 'kumkum',
    rows: [
      { label: 'Most Missed: Q6 Balancing Redox Equation', value: '42% accurate' },
      { label: 'Auto-built 3-minute bell ringer recap', value: 'Ready' },
    ],
  },
  'acc-readaloud-dyslexia': {
    header: 'Read Aloud & Typography',
    chip: 'WCAG 2.1 AA',
    chipTone: 'teal',
    rows: [
      { label: 'Letter Spacing + Open Letterforms', value: 'Active' },
      { label: 'Natural Indian Accent Narration', value: '0.85x–1.2x' },
    ],
  },
  'acc-leveled-passage': {
    header: 'Adaptive Reading Level',
    chip: 'Same Rigor',
    chipTone: 'gold',
    rows: [
      { label: 'Original NCERT Paragraph (Grade 8)', value: 'Standard' },
      { label: 'Simplified Vocabulary + Glossary Clues', value: 'Support' },
    ],
  },
  'acc-22-bhasha': {
    header: 'Multilingual Equality',
    chip: '22 Bhashas',
    chipTone: 'kumkum',
    rows: [
      { label: 'Tamil / Hindi / Telugu Side-by-Side', value: 'Instant' },
      { label: 'Builds English academic bridges gently', value: 'Dual tag' },
    ],
  },
  'acc-calm-focus': {
    header: 'Neurodiverse Focus Mode',
    chip: 'RPwD Ready',
    chipTone: 'indigo',
    rows: [
      { label: 'Hides countdown timers & peer rank pressure', value: 'Calm UI' },
      { label: 'High-contrast single-question card frame', value: '5.1:1 AA' },
    ],
  },
  'pres-bilingual-slides': {
    header: 'Smartboard Dual Captions',
    chip: 'Live Subtitles',
    chipTone: 'teal',
    rows: [
      { label: 'Slide 4: Electromagnetic Induction', value: 'EN + हिन्दी' },
      { label: 'Key scientific terms anchored inline', value: 'Glossary On' },
    ],
  },
  'pres-live-pulse': {
    header: 'In-Deck Comprehension Check',
    chip: '30-Sec Pulse',
    chipTone: 'kumkum',
    rows: [
      { label: '38 learners answered embedded Assertion poll', value: '92% live' },
      { label: 'Reveal bar distribution without pausing deck', value: 'Instant' },
    ],
  },
  'pres-smartboard-async': {
    header: 'Classroom + Absent Sync',
    chip: 'Dual Delivery',
    chipTone: 'indigo',
    rows: [
      { label: 'Teacher-led projector view in Section 9A', value: 'Live' },
      { label: 'Missed class? Low-data audio deck link', value: 'Shared' },
    ],
  },
  'pres-deck-to-flashcards': {
    header: 'Lesson-to-Revision Chain',
    chip: '3-in-1 Flow',
    chipTone: 'gold',
    rows: [
      { label: 'Mon Slides -> Wed Active Flashcards', value: 'Converted' },
      { label: 'Fri 10-Q Paper-Scan Unit Recap', value: 'Scheduled' },
    ],
  },
  'vid-interactive-checks': {
    header: 'DIKSHA & Video Checkpoints',
    chip: 'Pause & Ask',
    chipTone: 'teal',
    rows: [
      { label: '02:14 • Mitosis Metaphase Checkpoint', value: 'Q1 Embedded' },
      { label: '05:40 • Assertion Poll Before Next Clip', value: 'Q2 Embedded' },
    ],
  },
  'vid-ai-pause-points': {
    header: 'AI Concept Breakpoints',
    chip: 'Auto-Drafted',
    chipTone: 'kumkum',
    rows: [
      { label: 'Detected 4 key derivation transitions', value: 'Annotated' },
      { label: 'Bilingual prompts generated in 1 click', value: 'Editable' },
    ],
  },
  'vid-diksha-flipped': {
    header: 'Flipped Science Labs',
    chip: 'Pre-Class',
    chipTone: 'indigo',
    rows: [
      { label: '8-min titration safety & color change clip', value: '36/38 done' },
      { label: '40-min school period saved for real lab', value: 'Lab Ready' },
    ],
  },
  'vid-timestamp-mastery': {
    header: 'Rewatch & Struggle Heatmap',
    chip: 'Pinpointed',
    chipTone: 'gold',
    rows: [
      { label: 'Rewind spike at 03:45 (Lens Formula Sign)', value: 'Flagged' },
      { label: 'Targeted 4-minute starter queued for class', value: 'Ready' },
    ],
    progressLabel: 'Video Comprehension',
    progressPct: 81,
  },
  'fc-auto-recall': {
    header: 'Spaced-Recall Decks',
    chip: 'NCERT Mapped',
    chipTone: 'teal',
    rows: [
      { label: 'Class 10 Carbon & Its Compounds • 24 Cards', value: 'Active' },
      { label: 'Adapts repeat frequency per missed formula', value: 'Smart Queue' },
    ],
  },
  'fc-textbook-snap': {
    header: 'Board Notes Photo-to-Deck',
    chip: 'OCR Scan',
    chipTone: 'kumkum',
    rows: [
      { label: 'Snap handwritten blackboard derivations', value: 'Clean LaTeX' },
      { label: 'Turns textbook tables into prompt/answer pairs', value: '12 sec' },
    ],
  },
  'fc-bhasha-audio': {
    header: 'Audio Glossary Cards',
    chip: '22 Bhashas',
    chipTone: 'lavender',
    rows: [
      { label: 'Front: Osmosis | Back: சவ்வூடு பரவல்', value: 'Tap Audio' },
      { label: 'Dyslexia-friendly contrast & clean spacing', value: 'AA Safe' },
    ],
  },
  'fc-formula-mastery': {
    header: 'Board Formula Retention',
    chip: 'Pre-Board',
    chipTone: 'indigo',
    rows: [
      { label: 'Trigonometric Identities & Mirror Formula', value: '91% Retained' },
      { label: 'Flags 3 theorems needing recap before exam', value: 'Reviewed' },
    ],
    progressLabel: '7-Day Recall Score',
    progressPct: 91,
  },
};

export const ArivamPlatformTabVisual: React.FC<{ visualKey: PlatformVisualKey }> = ({
  visualKey,
}) => {
  const spec = PLATFORM_VISUAL_MAP[visualKey];
  return (
    <div className="afv-tab-ui">
      <div className="afv-shell-head">
        <span className="afv-shell-title">
          <SparkleIcon size={13} />
          <span>{spec.header}</span>
        </span>
        <span className={`afv-chip afv-chip--${spec.chipTone}`}>{spec.chip}</span>
      </div>

      <div className="afv-tab-rows">
        {spec.rows.map((row) => (
          <div key={row.label} className="afv-tab-line">
            <span>{row.label}</span>
            <small>{row.value}</small>
          </div>
        ))}
      </div>

      {spec.progressLabel && typeof spec.progressPct === 'number' && (
        <div className="afv-bar-row">
          <span>{spec.progressLabel}</span>
          <div className="afv-bar-track" aria-hidden="true">
            <div className="afv-bar-fill afv-bar-fill--teal" style={{ width: `${spec.progressPct}%` }} />
          </div>
          <strong className="tabular-nums">{spec.progressPct}%</strong>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. School Ecosystem, DIKSHA/WhatsApp Integrations & DPDP Privacy Shield    */
/* -------------------------------------------------------------------------- */

export const ArivamEnablementVisual: React.FC = () => (
  <div className="afv-enablement-card" aria-label="NEP 2020 50-hour teacher enablement and CPD portal">
    <div className="afv-shell-head">
      <span className="afv-shell-title">
        <SparkleIcon size={14} />
        <span>Arivam Faculty Enablement Hub</span>
      </span>
      <span className="afv-chip afv-chip--kumkum">50-Hr NEP CPD</span>
    </div>
    <div className="afv-tab-grid-2">
      <div className="afv-mini-stat">
        <strong>Sahodaya Master Trainers</strong>
        <span>Dedicated academic specialist for every school &amp; trust</span>
      </div>
      <div className="afv-mini-stat">
        <strong>Bilingual Staffroom Playbooks</strong>
        <span>Quick guides in EN, தமிழ், हिन्दी &amp; मराठी</span>
      </div>
    </div>
    <div className="afv-sync-banner">
      <span>Average School Onboarding Time</span>
      <span className="afv-sync-pill">Under 48 Hours</span>
    </div>
  </div>
);

export const ArivamIntegrationsVisual: React.FC = () => {
  const integrations = [
    { name: 'DIKSHA Mapped', status: 'Competency IDs', glyph: 'D' },
    { name: 'UDISE+ Rosters', status: 'Bulk CSV Sync', glyph: 'U+' },
    { name: 'WhatsApp Parent', status: 'Bilingual Cards', glyph: 'WA' },
    { name: 'Google Classroom', status: 'One-Click Post', glyph: 'GC' },
    { name: 'Microsoft Teams', status: 'SSO + Marks', glyph: 'MT' },
    { name: 'School ERP API', status: 'Term Reports', glyph: 'ERP' },
  ];
  return (
    <div
      className="afv-integrations-grid"
      aria-label="Integrations with DIKSHA, UDISE+, WhatsApp Parent updates, Google Classroom, Microsoft Teams, and School ERP"
    >
      {integrations.map((item) => (
        <div key={item.name} className="afv-integration-tile">
          <span className="afv-integration-badge" aria-hidden="true">
            <strong style={{ fontSize: '0.72rem', letterSpacing: '0.03em' }}>{item.glyph}</strong>
          </span>
          <strong>{item.name}</strong>
          <span>{item.status}</span>
        </div>
      ))}
    </div>
  );
};

export const ArivamPrivacyShieldVisual: React.FC = () => (
  <div
    className="afv-privacy-shield-card"
    aria-label="India DPDP Act 2023 compliance and India data residency shield"
  >
    <div className="afv-shell-head">
      <span className="afv-shell-title">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.5l7.5 3.2v5.8c0 5-3.2 9.4-7.5 10.9-4.3-1.5-7.5-5.9-7.5-10.9V5.7L12 2.5z"
            fill="#0E1A2B"
          />
          <path
            d="M8.8 12.2l2.1 2.2 4.4-4.6"
            stroke="#14B8A6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Arivam Child Data Protection Vault</span>
      </span>
      <span className="afv-chip afv-chip--teal">DPDP Act 2023</span>
    </div>

    <div className="afv-privacy-pillars">
      <div className="afv-privacy-box">
        <strong>India Data Residency</strong>
        <span>Hosted solely in Mumbai &amp; Hyderabad regions</span>
      </div>
      <div className="afv-privacy-box">
        <strong>Zero AI Model Training</strong>
        <span>Student answers never train public AI</span>
      </div>
      <div className="afv-privacy-box">
        <strong>School-Verified Consent</strong>
        <span>Strict minor data minimization by role</span>
      </div>
      <div className="afv-privacy-box">
        <strong>ISO 27001 &amp; CERT-In</strong>
        <span>AES-256 at rest &amp; TLS 1.3 transport</span>
      </div>
    </div>
  </div>
);

export const ArivamTrustBadgesStrip: React.FC = () => {
  const badges = [
    { title: 'DPDP Act 2023', sub: 'Child Privacy Aligned' },
    { title: 'India Data Residency', sub: 'Mumbai & Hyderabad' },
    { title: 'ISO / IEC 27001', sub: 'Enterprise Security' },
    { title: 'CERT-In Controls', sub: 'Audited Logging' },
    { title: 'WCAG 2.1 AA', sub: 'RPwD Accessible' },
    { title: 'Zero AI Training', sub: 'Student Records Pledge' },
  ];
  return (
    <div className="wg-trust-strip" aria-label="Security certifications and Indian compliance standards">
      {badges.map((b) => (
        <div key={b.title} className="afv-trust-badge-pill">
          <strong>{b.title}</strong>
          <span>{b.sub}</span>
        </div>
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Student Handwritten Indian Desk Note Cards                              */
/* -------------------------------------------------------------------------- */

export const ArivamStudentNoteCard: React.FC<{ note: StudentNote; isCenter?: boolean }> = ({
  note,
  isCenter = false,
}) => (
  <div
    className={`afv-note-card is-${note.tone} ${isCenter ? 'is-center' : ''}`}
    style={{ transform: `rotate(${isCenter ? 0.5 : note.tilt}deg)` }}
  >
    <div className="afv-note-tape" aria-hidden="true" />
    <div className="afv-note-header">
      <span className="afv-chip afv-chip--indigo">{note.badge}</span>
      <span className="afv-note-meta">{note.meta}</span>
    </div>
    <p className="afv-note-quote">{note.quote}</p>
    <div className="afv-note-footer">
      <span className="afv-note-author">— {note.name}</span>
      <span className="afv-chip afv-chip--teal">{note.highlight}</span>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* 7. Indian Educator Editorial Portrait Artworks                             */
/* -------------------------------------------------------------------------- */

const PORTRAIT_CONFIG: Record<
  EducatorPortraitKey,
  {
    bgVariant: 'warm' | 'teal' | 'lavender';
    attireFill: string;
    accentFill: string;
    hairPath: string;
    hasGlasses: boolean;
    hasBindi: boolean;
  }
> = {
  meenakshi: {
    bgVariant: 'warm',
    attireFill: '#C93B14',
    accentFill: '#F3DF6D',
    hairPath: 'M56 76C56 44 124 44 124 76V104H56V76Z',
    hasGlasses: true,
    hasBindi: true,
  },
  ananya: {
    bgVariant: 'teal',
    attireFill: '#0F766E',
    accentFill: '#FCFAF3',
    hairPath: 'M54 74C54 40 126 40 126 74V112H54V74Z',
    hasGlasses: true,
    hasBindi: true,
  },
  karthik: {
    bgVariant: 'lavender',
    attireFill: '#0E1A2B',
    accentFill: '#FF6B2B',
    hairPath: 'M59 68C61 46 119 46 121 68C114 60 66 60 59 68Z',
    hasGlasses: true,
    hasBindi: false,
  },
  priya: {
    bgVariant: 'teal',
    attireFill: '#7C2D12',
    accentFill: '#8BE4D8',
    hairPath: 'M56 72C56 42 124 42 124 72V108H56V72Z',
    hasGlasses: false,
    hasBindi: true,
  },
  deepak: {
    bgVariant: 'warm',
    attireFill: '#1E293B',
    accentFill: '#14B8A6',
    hairPath: 'M58 69C62 45 118 45 122 69C113 62 67 62 58 69Z',
    hasGlasses: true,
    hasBindi: false,
  },
  kavitha: {
    bgVariant: 'lavender',
    attireFill: '#0F766E',
    accentFill: '#F3DF6D',
    hairPath: 'M56 74C56 43 124 43 124 74V106H56V74Z',
    hasGlasses: false,
    hasBindi: true,
  },
};

export const ArivamEducatorPortrait: React.FC<{ educator: TeacherQuote }> = ({ educator }) => {
  const cfg = PORTRAIT_CONFIG[educator.portraitKey];
  const panelClass =
    cfg.bgVariant === 'teal'
      ? 'afv-portrait-panel is-teal'
      : cfg.bgVariant === 'lavender'
        ? 'afv-portrait-panel is-lavender'
        : 'afv-portrait-panel';

  return (
    <div className={panelClass}>
      <svg
        className="afv-portrait-art"
        viewBox="0 0 180 185"
        fill="none"
        role="img"
        aria-label={`Editorial portrait illustration of ${educator.name}`}
      >
        {/* Pulli-Kolam halo frame */}
        <circle cx="90" cy="86" r="72" fill="rgba(252,250,243,0.78)" stroke="#0E1A2B" strokeWidth="2" />
        <circle cx="90" cy="86" r="64" stroke="#C93B14" strokeWidth="1.2" strokeDasharray="4 4" />
        <circle cx="28" cy="28" r="3.5" fill="#0E1A2B" />
        <circle cx="152" cy="28" r="3.5" fill="#0E1A2B" />

        {/* Hair Back / Crown */}
        <path d={cfg.hairPath} fill="#162033" />

        {/* Attire & Saree/Jacket Trim */}
        <path d="M36 168C40 132 62 120 90 120C118 120 140 132 144 168H36Z" fill={cfg.attireFill} />
        <path d="M58 126L114 168H94L48 134L58 126Z" fill={cfg.accentFill} />

        {/* Neck & Face */}
        <rect x="81" y="102" width="18" height="22" rx="8" fill="#D59B76" />
        <rect x="64" y="54" width="52" height="58" rx="26" fill="#E1AA84" />

        {/* Eyes & Smile */}
        <circle cx="79" cy="80" r="2.7" fill="#0E1A2B" />
        <circle cx="101" cy="80" r="2.7" fill="#0E1A2B" />
        <path d="M81 94C85 98 95 98 99 94" stroke="#7C2D12" strokeWidth="2.3" strokeLinecap="round" />

        {/* Cultural Details */}
        {cfg.hasBindi && <circle cx="90" cy="70" r="2.4" fill="#C93B14" />}
        {cfg.hasGlasses && (
          <g stroke="#0E1A2B" strokeWidth="2" fill="none">
            <rect x="69" y="74" width="17" height="12" rx="4" />
            <rect x="94" y="74" width="17" height="12" rx="4" />
            <path d="M86 80h8" />
          </g>
        )}
      </svg>

      <div className="afv-portrait-meta">
        <strong>{educator.impactMetric}</strong>
        <span>{educator.schoolBadge}</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. Subject Activities Grid Cards (10 Indian K-12 Tiles)                    */
/* -------------------------------------------------------------------------- */

export const ArivamSubjectPreview: React.FC<{
  visualKey: SubjectVisualKey;
  boardTag: string;
}> = ({ visualKey, boardTag }) => {
  const renderBody = () => {
    switch (visualKey) {
      case 'math':
        return (
          <>
            <strong className="afv-subject-prompt">Quadratic Roots &amp; Slope Lab</strong>
            <span className="afv-subject-detail">Find x-intercepts of x² - 5x + 6 = 0</span>
            <svg width="100%" height="58" viewBox="0 0 220 58" fill="none" aria-hidden="true">
              <line x1="10" y1="44" x2="210" y2="44" stroke="#0E1A2B" strokeWidth="1.2" opacity="0.35" />
              <line x1="110" y1="6" x2="110" y2="54" stroke="#0E1A2B" strokeWidth="1.2" opacity="0.35" />
              <path d="M52 10Q110 72 168 10" stroke="#C93B14" strokeWidth="2.6" fill="none" />
              <circle cx="80" cy="44" r="4.5" fill="#0F766E" />
              <circle cx="140" cy="44" r="4.5" fill="#0F766E" />
            </svg>
          </>
        );
      case 'science':
        return (
          <>
            <strong className="afv-subject-prompt">Concave Mirror Ray Diagram</strong>
            <span className="afv-subject-detail">Drag object past Focus (F) to trace real inverted image</span>
            <svg width="100%" height="58" viewBox="0 0 220 58" fill="none" aria-hidden="true">
              <line x1="16" y1="32" x2="195" y2="32" stroke="#0E1A2B" strokeWidth="1.4" strokeDasharray="3 3" />
              <path d="M180 8C194 22 194 42 180 54" stroke="#0E1A2B" strokeWidth="3" fill="none" />
              <line x1="42" y1="14" x2="186" y2="14" stroke="#FF6B2B" strokeWidth="2.2" />
              <line x1="186" y1="14" x2="96" y2="46" stroke="#0F766E" strokeWidth="2.2" />
              <circle cx="132" cy="32" r="3.5" fill="#C93B14" />
            </svg>
          </>
        );
      case 'english':
        return (
          <>
            <strong className="afv-subject-prompt">Evidence &amp; Clause Builder</strong>
            <span className="afv-subject-detail">Highlight the subordinate clause &amp; tone in unseen prose</span>
          </>
        );
      case 'social-science':
        return (
          <>
            <strong className="afv-subject-prompt">Indian Constitution &amp; Monsoons</strong>
            <span className="afv-subject-detail">Map SW Monsoon winds &amp; Fundamental Rights articles</span>
          </>
        );
      case 'ai-coding':
        return (
          <>
            <strong className="afv-subject-prompt">Python Loop &amp; AI Ethics Trace</strong>
            <span className="afv-subject-detail" style={{ fontFamily: 'monospace' }}>
              for mark in scores: if mark &gt;= 75: mastery += 1
            </span>
          </>
        );
      case 'board-prep':
        return (
          <>
            <strong className="afv-subject-prompt">Class 10 &amp; 12 HOTS Mock</strong>
            <span className="afv-subject-detail">Assertion–Reason &amp; Case-Based timer practice</span>
          </>
        );
      case 'reading':
        return (
          <>
            <strong className="afv-subject-prompt">Leveled Read-Aloud Stories</strong>
            <span className="afv-subject-detail">Calm pacing • Glossary tap • Comprehension checks</span>
          </>
        );
      case 'indian-languages':
        return (
          <>
            <strong className="afv-subject-prompt">22-Language Bhasha Flashcards</strong>
            <div className="afv-bhasha-triad">
              <div className="afv-bhasha-triad-item">
                <strong>அறிவு</strong>
                <span>Tamil</span>
              </div>
              <div className="afv-bhasha-triad-item">
                <strong>ज्ञान</strong>
                <span>Hindi / Skt</span>
              </div>
              <div className="afv-bhasha-triad-item">
                <strong>ಜ್ಞಾನ</strong>
                <span>Kannada</span>
              </div>
            </div>
          </>
        );
      case 'writing':
        return (
          <>
            <strong className="afv-subject-prompt">Analytical Paragraph Rubric</strong>
            <span className="afv-subject-detail">Clear claim &bull; Text evidence &bull; Peer review</span>
          </>
        );
      case 'primary-fln':
      default:
        return (
          <>
            <strong className="afv-subject-prompt">NIPUN Bharat Numeracy &amp; Reading</strong>
            <span className="afv-subject-detail">Picture stories, coin sums &amp; screen-free print sheets</span>
            <div className="afv-bhasha-row">
              <span className="afv-chip afv-chip--teal">10s + 1s Blocks</span>
              <span className="afv-chip afv-chip--kumkum">Bilingual Audio</span>
            </div>
          </>
        );
    }
  };

  return (
    <div className="afv-subject-inner">
      <div className="afv-subject-top">
        <span className="afv-subject-board">{boardTag}</span>
        <span className="afv-chip afv-chip--teal">Paper + Live</span>
      </div>
      <div className="afv-subject-body">{renderBody()}</div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. Authored App Store Badges (Footer)                                      */
/* -------------------------------------------------------------------------- */

export const ArivamStoreBadges: React.FC = () => (
  <div className="afv-store-stack">
    <a
      href="#capabilities"
      className="afv-store-btn"
      aria-label="Get Arivam Teacher Scan on Google Play"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4.5 3.5L15.5 12L4.5 20.5V3.5Z" fill="#14B8A6" />
        <path d="M15.5 12L19.5 9.2L15.5 6.8V12Z" fill="#F3DF6D" />
        <path d="M15.5 12L19.5 14.8L15.5 17.2V12Z" fill="#FF6B2B" />
      </svg>
      <span className="afv-store-label">
        <small>Google Play</small>
        <strong>Arivam Teacher Scan</strong>
      </span>
    </a>
    <a
      href="#capabilities"
      className="afv-store-btn"
      aria-label="Download Arivam Educator on the App Store"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="4" stroke="#F6F2E6" strokeWidth="1.8" />
        <path d="M8.5 14.5L12 8.5L15.5 14.5M9.8 12.8H14.2" stroke="#FF6B2B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="afv-store-label">
        <small>App Store</small>
        <strong>Arivam Educator</strong>
      </span>
    </a>
  </div>
);
