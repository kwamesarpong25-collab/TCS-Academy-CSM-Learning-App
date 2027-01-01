export interface QuizQuestion {
  id: string;
  module: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    module: 1,
    question: 'What is the core difference between Inbound Marketing and Outbound Marketing?',
    options: [
      'Inbound only uses paid ads; Outbound only uses blogs.',
      'Inbound earns attention with helpful content matching search intent; Outbound interrupts broad audiences.',
      'Outbound is free; Inbound requires large TV budgets.',
      'Inbound skips Buyer Personas completely.',
    ],
    correctIndex: 1,
    explanation: 'Inbound pulls high-intent audiences in through SEO, content, and education, compounding results over time.',
  },
  {
    id: 'q2',
    module: 1,
    question: 'Which statement best describes a Buyer Persona?',
    options: [
      'Any age range targeted on Facebook.',
      'A research-backed profile capturing your ideal customer’s goals, pain points, objections, and buying triggers.',
      'A list of your internal sales reps.',
      'A competitor’s top-performing ad headline.',
    ],
    correctIndex: 1,
    explanation: 'Strong Buyer Personas reflect real customer objections and triggers—not vague demographics.',
  },
  {
    id: 'q3',
    module: 2,
    question: 'Why are high-quality backlinks important for SEO?',
    options: [
      'They replace the need for fast mobile pages.',
      'They signal to search engines that reputable websites trust and endorse your content.',
      'They automatically lower Meta Ads CPC to zero.',
      'They hide broken links from Google.',
    ],
    correctIndex: 1,
    explanation: 'Backlinks act as editorial votes of confidence that strengthen domain authority and organic rankings.',
  },
  {
    id: 'q4',
    module: 2,
    question: 'Why should marketers study competitors in the Meta Ad Library?',
    options: [
      'To copy competitor logos directly.',
      'To spot proven ad hooks, offers, and formats running profitably for 60+ days before testing budget.',
      'To delete competitors’ ads.',
      'To bypass UTM tracking.',
    ],
    correctIndex: 1,
    explanation: 'Longevity in the public Ad Library helps you identify winning angles ethically before spending media budget.',
  },
  {
    id: 'q5',
    module: 3,
    question: 'Which content format best matches the Bottom of Funnel (BoFu / Decision) stage?',
    options: [
      'A broad motivational quote post.',
      'A “What is Digital Marketing?” intro post.',
      'A detailed case study, product demo, ROI calculator, or side-by-side comparison.',
      'A meme about Monday mornings.',
    ],
    correctIndex: 2,
    explanation: 'BoFu buyers are choosing a solution—proof, demos, and comparisons help them decide confidently.',
  },
  {
    id: 'q6',
    module: 4,
    question: 'Which landing page change usually boosts conversion rates the fastest without hurting lead quality?',
    options: [
      'Adding 8 extra navigation links and 10 required form fields.',
      'Removing nav distractions, keeping strong Message Match, and using 3–4 focused fields (e.g., Work Email + Company Size).',
      'Replacing headlines with vague slogans.',
      'Hiding the CTA button below 5 paragraphs.',
    ],
    correctIndex: 1,
    explanation: 'Focused single-goal layouts plus smart qualification fields lower friction while keeping leads relevant.',
  },
  {
    id: 'q7',
    module: 5,
    question: 'Why must every automated nurture flow include a Goal Exit condition?',
    options: [
      'To slow down email delivery.',
      'So contacts who already bought or booked a demo stop receiving automated sales pitches.',
      'To increase unsubscribe rates.',
      'To bypass SPF and DKIM checks.',
    ],
    correctIndex: 1,
    explanation: 'Goal Exit keeps your automation respectful and prevents embarrassing post-purchase sales emails.',
  },
  {
    id: 'q8',
    module: 6,
    question: 'What is the purpose of a Marketing–Sales SLA (Service Level Agreement)?',
    options: [
      'To let Marketing ignore lead quality completely.',
      'To document mutual commitments: agreed MQL quality/volume, fast Sales response speed, and closed-loop CRM feedback.',
      'To eliminate CRM tracking.',
      'To replace discovery calls with newsletters.',
    ],
    correctIndex: 1,
    explanation: 'An SLA aligns both teams around revenue, lead scoring definitions, and rapid follow-up.',
  },
  {
    id: 'q9',
    module: 7,
    question: 'What is the difference between ROAS and ROI?',
    options: [
      'They are identical formulas.',
      'ROAS measures gross revenue per dollar of ad spend; ROI measures true net profit after ALL costs.',
      'ROI only tracks social media likes.',
      'ROAS ignores ad revenue.',
    ],
    correctIndex: 1,
    explanation: 'A campaign can show high ROAS and still lose money if product margins and overhead exceed revenue.',
  },
  {
    id: 'q10',
    module: 7,
    question: 'A campaign has strong CTR (2.5%) and low CPC, yet 84% of mobile visitors bounce with zero conversions. Where is the leak?',
    options: [
      'The ad hook needs to be deleted immediately.',
      'The landing page experience, load speed, mobile layout, or Message Match.',
      'Email SPF records.',
      'Backlink anchor text.',
    ],
    correctIndex: 1,
    explanation: 'High CTR proves the ad attracts clicks; high bounce proves the post-click experience is breaking conversion.',
  },
  {
    id: 'q11',
    module: 8,
    question: 'What does Human-in-the-Loop (HITL) mean for AI marketing workflows?',
    options: [
      'Letting AI publish unedited ads and fabricate stats automatically.',
      'Having AI speed up research and first drafts while humans verify facts, brand voice, privacy, and final approval.',
      'Banning AI tools from research.',
      'Pasting customer invoices into public prompts.',
    ],
    correctIndex: 1,
    explanation: 'HITL blends AI execution speed with human judgment, accuracy, and brand trust.',
  },
  {
    id: 'q12',
    module: 9,
    question: 'You need 50 new customers with a 25% Sales close rate and 40% MQL→SQL rate. How many MQLs do you need?',
    options: ['100 MQLs', '200 MQLs', '500 MQLs', '1,000 MQLs'],
    correctIndex: 2,
    explanation: 'Reverse-funnel math: 50 ÷ 0.25 = 200 SQLs; 200 ÷ 0.40 = 500 MQLs needed.',
  },
];

export const PASSING_SCORE_PCT = 75;
