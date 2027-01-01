import { WeekModule } from '../types/course';

export const weeksPart3: WeekModule[] = [
  {
    week: 9,
    title: 'Planning and Insights',
    shortTitle: 'Planning & Insights',
    subtitle: 'Full-Funnel Strategy, Channel Selection, Conversational Marketing & Market Trends',
    track: 'Strategy',
    icon: 'map',
    accentColor: 'border-t-indigo-500',
    iconBg: 'bg-indigo-50',
    iconText: 'text-indigo-700',
    accentHex: '#6366F1',
    primaryCompany: 'RD Station',
    lessons: [
      {
        id: 'm9-l1',
        title: 'Building a Complete Marketing Plan: From Attraction to Sales',
        readTime: '9 min',
        summary: 'Connect goals, personas, channels, conversion offers, nurture sequences, SLAs, and KPIs into one executable 90-day strategic plan.',
        sections: [
          {
            heading: 'Reverse-Engineer Revenue Goals Into Funnel Targets',
            paragraphs: [
              'Strong marketing plans never start with “let’s post 3 times a week.” They start from the revenue goal and calculate backward through real conversion rates:',
            ],
            table: {
              headers: ['Funnel Step', 'Example Conversion Rate', '90-Day Target Needed'],
              rows: [
                ['Revenue Goal', 'Avg deal $1,000', '$50,000 (50 new customers)'],
                ['SQLs Needed', '25% close rate', '200 SQLs'],
                ['MQLs Needed', '40% MQL → SQL acceptance', '500 MQLs'],
                ['Total Leads Needed', '35% Lead → MQL score', '1,429 Leads'],
                ['Website Visits Needed', '10% Landing Page CVR', '14,290 Visits'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'Reverse-funnel math exposes unrealistic goals instantly before you waste a dollar.',
          'Review progress monthly and reallocate budget toward the highest-converting bottleneck.',
        ],
        terms: [
          {
            term: 'Reverse-Funnel Planning',
            definition: 'Working backward from a revenue target using historical conversion rates to calculate required traffic, leads, and MQLs.',
            example: 'Needing 50 sales at 25% win rate proves you must deliver 200 SQLs.',
          },
        ],
        sideNotes: [
          {
            title: '90-Day Focus',
            body: 'Plan big for 12 months, execute tightly in 90-day sprints with 2 core experiments per month.',
            kind: 'playbook',
          },
        ],
      },
      {
        id: 'm9-l2',
        title: 'Conversational Marketing: Create Conversations, Not Fires',
        readTime: '8 min',
        summary: 'Use WhatsApp, live chat, and instant DM routing to resolve questions proactively—turning hesitant browsers into loyal customers.',
        sections: [
          {
            heading: 'Conversations Beat Static Waitlists',
            paragraphs: [
              'Modern buyers hate filling out a form and waiting 48 hours for a generic reply. RD Station’s Planning & Insights module frames Conversational Marketing as creating structured, helpful dialogues (instant FAQ bots + smooth human handoff) instead of chaotic inbox fires.',
            ],
            bullets: [
              'Set clear response-time expectations inside automated welcome messages.',
              'Tag conversation intents (Pricing, Support, Partnership, Refund) to route straight to the right owner.',
              'Mine top 10 chat questions every month to inspire high-converting FAQ blogs and ad hooks.',
            ],
          },
        ],
        keyTakeaways: [
          'Fast, structured conversations cut buying friction without burning out small teams.',
          'Support and chat transcripts are free buyer-research goldmines.',
        ],
        terms: [
          {
            term: 'Conversational Marketing',
            definition: 'Using real-time messaging channels (WhatsApp, chat, Instagram DMs) to qualify intent, answer objections, and guide buyers instantly.',
            example: 'Answering a sizing or pricing question on WhatsApp in <2 minutes to close a stalled cart.',
          },
        ],
        sideNotes: [
          {
            title: '2026–2027 Market Trend',
            body: 'Top-performing brands highlighted in RD Station’s Panoramas reports blend AI triage for routine questions with fast human empathy for complex deals.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm9-l3',
        title: 'Applying Analytics: Real-World Growth Case Synthesis',
        readTime: '8 min',
        summary: 'Turn raw campaign numbers into sharp strategic narratives that win executive approval and budget.',
        sections: [
          {
            heading: 'The 3-Slide Executive Insight Formula',
            paragraphs: [
              'Never dump 40 spreadsheet rows onto a CEO. Summarize every campaign insight using three clear beats:',
            ],
            steps: [
              { title: '1. What Happened (Fact)', detail: 'Organic search traffic grew 34% MoM while paid LinkedIn CPL rose 22%.' },
              { title: '2. Why It Happened (Diagnosis)', detail: 'New BoFu comparison articles ranked top 3, while LinkedIn creative hit ad fatigue.' },
              { title: '3. What We Do Next (Decision)', detail: 'Shift $1,500 from tired LinkedIn ads into retargeting + publish 4 more comparison guides.' },
            ],
          },
        ],
        keyTakeaways: [
          'Data without a recommendation is just trivia—always end analysis with one clear decision.',
        ],
        terms: [
          {
            term: 'Ad Fatigue',
            definition: 'When an audience sees the same ad repeatedly, causing CTR to drop and CPA to rise.',
            example: 'Frequency climbing above 4.0 while CTR drops from 2.1% to 0.7%.',
          },
        ],
        sideNotes: [
          {
            title: 'Interview Secret',
            body: 'Memorizing Fact → Diagnosis → Decision instantly makes your case-study answers sound like a seasoned Marketing Manager.',
            kind: 'jd-insight',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-9',
      company: 'RD Station',
      roleTitle: 'Digital Marketing Manager',
      title: '90-Day Full-Funnel Turnaround Plan for a Regional E-Learning Brand',
      difficulty: 'Executive',
      businessModel: 'Hybrid B2C/B2B Growth & Marketing Automation Ecosystem',
      scenario: [
        'SkillBridge wants $60,000 in new course sales over the next 90 days ($200 average ticket = 300 buyers). Currently they get sporadic Instagram inquiries, answer WhatsApp manually 10 hours late, and have zero email automation or reporting dashboards.',
        'Build a reverse-funnel 90-day strategic roadmap prioritizing the highest-leverage moves first.',
      ],
      metrics: [
        { label: '90-Day Revenue Goal', value: '$60,000', note: '300 enrollments @ $200' },
        { label: 'WhatsApp Reply Time', value: '10 hours', note: 'High lead drop-off' },
        { label: 'Owned Email List', value: '1,200', note: 'Unused asset' },
      ],
      stakeholders: [
        { name: 'Beatriz Rocha', role: 'Founder', priority: 'Hit $60k without risking huge ad spend', sentiment: 'Ambitious' },
        { name: 'Lucas Meyer', role: 'Customer Support', priority: 'Stop drowning in repetitive DM questions', sentiment: 'Stressed' },
      ],
      jdSkillsTested: ['Reverse-Funnel Math', 'Conversational Marketing', 'Budget Prioritization', 'Executive Storytelling'],
      questions: [
        'Calculate traffic and leads needed if LP CVR = 15% and Lead → Sale rate = 8%.',
        'Design the 3-month phased sprint plan (Month 1 Foundation, Month 2 Scale, Month 3 Optimize).',
        'How will Conversational Marketing cut WhatsApp reply time from 10 hours to <5 minutes?',
      ],
      idealApproach: [
        'Reverse math: 300 buyers ÷ 0.08 = 3,750 leads needed; 3,750 ÷ 0.15 = 25,000 targeted visits.',
        'Month 1: Fix WhatsApp instant routing + launch landing page + activate 1,200 existing emails. Month 2: Launch Meta Ads + YouTube/SEO pillars. Month 3: Retarget warm visitors & refresh fatigued creative.',
        'Deploy automated WhatsApp FAQ greeting capturing course goal + instant link to syllabus and enrollment.',
      ],
    },
    rolePlay: {
      id: 'dm-rp-9',
      title: 'Pitching a Quarterly Marketing Budget to the Founder',
      company: 'RD Station',
      persona: 'Beatriz Rocha, Founder of SkillBridge',
      objective: 'Present a reverse-funnel 90-day plan with confidence and secure sign-off on Phase 1 priorities.',
      brief: 'Beatriz wants to jump straight to spending $10k on ads next week before fixing her slow WhatsApp replies or landing page.',
      steps: [
        {
          id: 'dm-rp-9-s1',
          speaker: 'Beatriz Rocha',
          role: 'Founder',
          message: 'Forget landing pages and WhatsApp bots—let’s just drop $10,000 on Instagram ads this week so we hit $60k fast!',
          contextHint: 'Use calm reverse-funnel logic to show why fixing conversion leaks first protects her cash.',
          choices: [
            {
              label: 'Show the leak math & propose a 7-day conversion sprint before scaling ads',
              quality: 'strong',
              responsePreview: 'I want to hit $60k just as fast—and protecting your $10k matters. Right now our 10-hour WhatsApp delay leaks half of interested buyers. Give me 7 days to launch the focused landing page, email flow, and instant WhatsApp greeting; then we turn on the ads into a bucket with zero holes.',
              feedback: 'Executive-level pushback: collaborative, ROI-driven, and concrete timeline.',
              customerReaction: 'A 7-day fix makes complete sense. Let’s plug the leak first, then scale ads.',
            },
            {
              label: 'Run half the budget now while fixing slowly',
              quality: 'acceptable',
              responsePreview: 'Let’s test $5,000 right now and fix the landing page in parallel.',
              feedback: 'Reasonable compromise, though still wastes part of the early ad spend on a leaky page.',
              customerReaction: 'Okay, let’s watch results daily.',
            },
            {
              label: 'Agree to spend all $10,000 immediately',
              quality: 'weak',
              responsePreview: 'Sure, I’ll launch $10,000 on Instagram ads tomorrow.',
              feedback: 'Sending paid traffic to a broken funnel burns cash and erodes founder trust.',
              customerReaction: 'Great—let me know when sales roll in!',
            },
          ],
        },
      ],
      debriefPoints: [
        'Smart strategy means saying “fix the bucket before pouring more water” with clear dates and math.',
      ],
    },
    assignment: {
      id: 'dm-as-9',
      title: '90-Day Full-Funnel Digital Marketing Strategic Plan',
      deliverableType: 'Executive Strategy Plan',
      estimatedTime: '60 min',
      brief: 'Combine everything from Modules 1–9 into one cohesive 90-day plan with reverse-funnel math, channel mix, automation, conversational flow, and KPI dashboard.',
      requirements: [
        'Clear revenue objective + reverse-funnel table (Traffic → Leads → MQL → SQL → Sales).',
        'Month 1, Month 2, and Month 3 execution milestones.',
        'Conversational marketing workflow (WhatsApp/DM triage).',
        'Fact → Diagnosis → Decision review cadence.',
      ],
      rubric: [
        'Mathematically consistent reverse-funnel table.',
        'Logical sequencing (fix conversion before scaling ads).',
        'Executive-ready clarity and readability.',
      ],
      template: `# 90-Day Full-Funnel Digital Marketing Plan\n\n## 1. Objective & Reverse-Funnel Math\n- Revenue Target:\n- Visits Needed:\n- Leads Needed:\n- MQLs / SQLs Needed:\n- Customers Needed:\n\n## 2. Core Channels & Offer\n- Primary Channels:\n- Flagship Lead Magnet:\n\n## 3. 3-Month Roadmap\n- **Month 1 (Foundation & Conversion):**\n- **Month 2 (Attraction & Nurture):**\n- **Month 3 (Optimization & Scale):**\n\n## 4. Conversational & Reporting Rhythm\n- WhatsApp / DM SLA:\n- Weekly KPI Review:\n`,
      portfolioTip: 'This is the centerpiece strategy doc for any Marketing Manager interview—publish it as a clean Notion page or PDF.',
    },
  },
  {
    week: 10,
    title: 'Discover RD Station Marketing & MarTech Stack',
    shortTitle: 'MarTech Stack Lab',
    subtitle: 'RD Station Free Trial Guide, Global Equivalents (HubSpot, GA4, Meta) & Integration Map',
    track: 'Tools & Stack',
    icon: 'layers',
    accentColor: 'border-t-emerald-500',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-700',
    accentHex: '#10B981',
    primaryCompany: 'RD Station',
    lessons: [
      {
        id: 'm10-l1',
        title: 'Navigating RD Station Marketing & Global Platform Equivalents',
        readTime: '8 min',
        summary: 'Learn the universal building blocks shared by RD Station Marketing, HubSpot, ActiveCampaign, Mailchimp, and Brevo—so you can master any tool fast.',
        sections: [
          {
            heading: 'Platform Comparison: Learn Concepts Once, Use Any Tool',
            paragraphs: [
              'Module 10 of the original RD Station course invites learners to launch a hands-on free trial of RD Station Marketing. Whether you practice inside RD Station, HubSpot’s free CRM, or Brevo, every modern marketing automation platform shares the exact same 6 core modules:',
            ],
            table: {
              headers: ['Core Capability', 'RD Station Marketing', 'Global Equivalents'],
              rows: [
                ['Landing Pages & Forms', 'Drag-and-drop LP, Pop-up & WhatsApp button', 'HubSpot, Unbounce, Leadpages, Wix'],
                ['Email & Segmentation', 'Segmented lists, A/B testing & templates', 'Mailchimp, Brevo, ActiveCampaign, Kit'],
                ['Automation Workflows', 'Visual triggers, waits, branches & tags', 'HubSpot Workflows, ActiveCampaign, Make/Zapier'],
                ['Lead Scoring & CRM Sync', 'Fit (A–D) + Interest score → RD CRM', 'HubSpot, Salesforce, Pipedrive'],
                ['Analytics & Dashboards', 'Funnel conversion, channel ROI reports', 'GA4, Looker Studio, PostHog'],
                ['AI Copy & Assistants', 'Built-in AI campaign helper', 'HubSpot Breeze, Claude, ChatGPT'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'Tools change interfaces yearly, but triggers, segments, scoring, and attribution stay universal.',
          'Practice end-to-end inside a free trial sandbox so you can speak confidently about real UI workflows in interviews.',
        ],
        terms: [
          {
            term: 'MarTech Stack',
            definition: 'The connected collection of software tools a marketing team uses to attract, capture, nurture, analyze, and hand off customers.',
            example: 'WordPress + GA4 + HubSpot/RD Station + Meta Ads + Zapier.',
          },
        ],
        sideNotes: [
          {
            title: 'RD Station Link',
            body: 'Explore the original RD Station Marketing platform anytime at rdstation.com or practice the identical workflows inside HubSpot’s free tier.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm10-l2',
        title: 'UTM Campaign Link Builder (Interactive Lab)',
        readTime: '7 min',
        summary: 'Generate spotless, GA4-ready tracking URLs in seconds so every email, ad, and WhatsApp link attributes revenue cleanly.',
        sections: [
          {
            heading: 'Standardize Links Before Launch Day',
            paragraphs: [
              'A single missing or capitalized UTM breaks clean reporting across teams. Use the interactive builder below to generate clean URLs ready for LinkedIn, Google Ads, Email, and WhatsApp campaigns.',
            ],
          },
        ],
        keyTakeaways: [
          'Store every launched campaign URL inside a single shared UTM sheet.',
        ],
        terms: [
          {
            term: 'Campaign Taxonomy',
            definition: 'A standardized naming convention shared by the entire team for UTM tags, email names, ad sets, and CRM tags.',
            example: 'All channels lowercase with underscores: “q2_launch_lead_magnet”.',
          },
        ],
        sideNotes: [
          {
            title: 'Try It Below',
            body: 'Generate and copy a clean UTM-tagged URL right now using the embedded interactive lab.',
            kind: 'playbook',
          },
        ],
        embeddedLab: 'utm-builder',
      },
      {
        id: 'm10-l3',
        title: 'Pre-Launch Campaign QA Checklist',
        readTime: '6 min',
        summary: 'Avoid costly broken-link, wrong-audience, and missing-pixel disasters with a 7-point launch checklist.',
        sections: [
          {
            heading: 'Never Hit “Publish” Without Testing Every Link',
            paragraphs: [
              'Test your complete user journey like a brand-new customer on your own phone before spending $1 on promotion.',
            ],
            bullets: [
              'Submit your own test email through the live form and confirm Thank-You page loads cleanly.',
              'Verify confirmation email lands in Primary inbox (not Spam) with working links.',
              'Test WhatsApp button pre-filled text on a real mobile device.',
              'Confirm GA4 / Meta Pixel conversion events fire once per submit.',
              'Check CRM record creation, lifecycle stage, and lead owner routing.',
              'Verify mobile layout readability (thumb buttons, zero clipped text).',
              'Double-check UTM parameters on every external traffic link.',
            ],
          },
        ],
        keyTakeaways: [
          'One 5-minute mobile QA test saves thousands in wasted ad clicks.',
        ],
        terms: [
          {
            term: 'Tracking Pixel',
            definition: 'A small JavaScript snippet (e.g., Meta Pixel or Google Tag) installed on your site to measure conversions and build retargeting audiences.',
            example: 'Firing a “Lead” event automatically when the Thank-You page opens.',
          },
        ],
        sideNotes: [
          {
            title: 'Real-World Habit',
            body: 'Top performance marketers run every QA checklist with a teammate before enabling paid ad budgets.',
            kind: 'warning',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-10',
      company: 'RD Station',
      roleTitle: 'Marketing Operations Specialist',
      title: 'Launching a Zero-Gap End-to-End Campaign Tech Stack',
      difficulty: 'Intermediate',
      businessModel: 'All-in-One Marketing Automation & CRM Stack',
      scenario: [
        'HomeFlow Solar runs Facebook Lead Ads, collects contacts in random Google Sheets, emails brochures manually every Friday, and has no UTM tags or CRM tracking. Sales loses 40% of leads simply because nobody followed up within 24 hours.',
      ],
      metrics: [
        { label: 'Leads Lost in Sheets', value: '40%', note: 'No CRM automation' },
        { label: 'Manual Follow-up Delay', value: 'Up to 5 days', note: 'Friday batch emails' },
        { label: 'UTM Coverage', value: '0%', note: 'Blind ad attribution' },
      ],
      stakeholders: [
        { name: 'Victor Hugo', role: 'Operations Manager', priority: 'Connect ads → automation → CRM cleanly', sentiment: 'Ready to modernize' },
      ],
      jdSkillsTested: ['MarTech Stack Architecture', 'CRM Integration', 'UTM Governance', 'Campaign QA'],
      questions: [
        'Map the connected tool flow from Facebook Ad click → Landing Page → Instant Email + WhatsApp → CRM Deal.',
        'Create 3 clean UTM links distinguishing Meta Feed, Instagram Reels, and Email Newsletter.',
        'List 4 QA tests you must pass before scaling ad spend.',
      ],
      idealApproach: [
        'Eliminate manual CSV uploads completely using native CRM sync (RD Station / HubSpot) or Zapier/Make.',
        'Trigger instant brochure email + optional WhatsApp greeting in <60 seconds and route high-intent leads directly to Sales.',
        'Verify live GA4 + Meta Pixel firing on a test phone before enabling daily spend.',
      ],
    },
    assignment: {
      id: 'dm-as-10',
      title: 'End-to-End MarTech Stack Blueprint & Launch Checklist',
      deliverableType: 'Tech Stack Spec',
      estimatedTime: '40 min',
      brief: 'Document your complete campaign tech stack—connecting traffic, landing page, WhatsApp, email nurture, CRM, and GA4 analytics—plus a verified QA checklist.',
      requirements: [
        'Table listing 6 stack layers, chosen tool (free/low-cost friendly), and exact integration connection.',
        '3 standardized UTM links built using the Interactive Lab.',
        'Complete 7-point pre-launch QA checklist signed off.',
      ],
      rubric: [
        'Zero manual spreadsheet bottlenecks.',
        'Clean, consistent UTM taxonomy.',
        'Practical, budget-conscious tool choices.',
      ],
      template: `# MarTech Stack Blueprint & Launch Checklist\n\n## Connected Tool Map\n| Layer | Chosen Tool | Connects To | Data Passed |\n| --- | --- | --- | --- |\n| Ads / Traffic | | | |\n| Landing Page | | | |\n| Email & Automation | | | |\n| WhatsApp Capture | | | |\n| Sales CRM | | | |\n| Analytics / GA4 | | | |\n\n## Verified UTM Links\n1. \n2. \n3. \n\n## 7-Point Pre-Launch QA\n- [ ] Test form submit & Thank-You page\n- [ ] Primary inbox test\n- [ ] Mobile WhatsApp button test\n- [ ] Pixel / GA4 event check\n- [ ] CRM routing & tags verified\n- [ ] Mobile responsiveness verified\n- [ ] UTMs verified across all ads\n`,
      portfolioTip: 'Even entry-level roles reward candidates who understand how tools connect cleanly under the hood.',
    },
  },
  {
    week: 11,
    title: 'Final Assessment & Certificate of Completion',
    shortTitle: 'Final Exam & Certificate',
    subtitle: 'Portfolio Packaging, Career Pathways, Graded Exam & Official Completion Certificate',
    track: 'Certification',
    icon: 'award',
    accentColor: 'border-t-amber-500',
    iconBg: 'bg-amber-50',
    iconText: 'text-amber-700',
    accentHex: '#F59E0B',
    primaryCompany: 'RD Station',
    lessons: [
      {
        id: 'm11-l1',
        title: 'Turning Your 11 Assignments Into a Hiring-Ready Portfolio',
        readTime: '7 min',
        summary: 'Package your buyer personas, channel matrices, landing page specs, nurture flows, SLA docs, and ROI reports into a crisp portfolio that beats generic resumes.',
        sections: [
          {
            heading: 'Show Proof, Not Buzzwords',
            paragraphs: [
              'Hiring managers skim resumes in 10 seconds—yet spend minutes inspecting real marketing artifacts. Export your finished work from Portfolio Hub as Markdown (.md) and feature your top 4 projects on LinkedIn, GitHub, Notion, or Copyfolio using the Problem → Strategy → Execution → Expected Outcome format.',
            ],
            bullets: [
              'Project 1 (Strategy): Buyer Persona & 90-Day Full-Funnel Plan (Modules 1 & 9).',
              'Project 2 (Acquisition): Channel Matrix & Keyword/Content Map (Modules 2 & 3).',
              'Project 3 (Conversion & Automation): Landing Page Spec + 5-Step Email/WhatsApp Flow (Modules 4 & 5).',
              'Project 4 (Revenue & AI): Smarketing SLA + ROI Diagnostic + AI Prompt Kit (Modules 6, 7 & 8).',
            ],
          },
        ],
        keyTakeaways: [
          'Quality beats volume: curate 3–4 polished, visual case studies right at the top of your portfolio.',
          'Always explain the “WHY” behind every choice and tie it back to business revenue.',
        ],
        terms: [
          {
            term: 'T-Shaped Marketer',
            definition: 'Someone with broad working knowledge across all Digital Marketing channels (top bar of the T) plus deep mastery in 1–2 specialties (vertical bar).',
            example: 'Solid across SEO, Email, and Analytics—deep specialist in Paid Search & CRO.',
          },
        ],
        sideNotes: [
          {
            title: 'Take Your Final Exam',
            body: 'Once ready, click Final Exam & Certificate in the left sidebar to pass the 12-question assessment (75%+) and unlock your printable Certificate of Completion!',
            kind: 'playbook',
          },
        ],
      },
      {
        id: 'm11-l2',
        title: 'Digital Marketing Career Pathways & Next Steps',
        readTime: '6 min',
        summary: 'Choose your first specialization track—Growth, Content/SEO, Paid Media, Lifecycle/Email, or MOps—and keep compounding skills.',
        sections: [
          {
            heading: '5 High-Demand Career Tracks After This Course',
            paragraphs: [
              'Every module you completed maps directly to real full-time roles in tech, SaaS, e-commerce, and agencies:',
            ],
            table: {
              headers: ['Role Track', 'Modules to Emphasize', 'Core Tools to Practice'],
              rows: [
                ['Content & SEO Specialist', 'Modules 2 & 3', 'Semrush, Ahrefs, WordPress, YouTube'],
                ['Paid Media / Performance', 'Modules 2, 4 & 7', 'Google Ads, Meta Ads, Looker Studio'],
                ['Lifecycle / Email Marketer', 'Modules 4 & 5', 'RD Station, ActiveCampaign, Klaviyo, Brevo'],
                ['Marketing Ops / RevOps', 'Modules 6, 7 & 10', 'HubSpot, Salesforce, GA4, Zapier'],
                ['AI Growth Strategist', 'Modules 8 & 9', 'Claude, ChatGPT, HubSpot AI, Canva'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'Pair this foundation with free hands-on certificates from Google Skillshop (GA4/Ads) and HubSpot Academy.',
        ],
        terms: [
          {
            term: 'Demand Generation',
            definition: 'Full-funnel B2B marketing focused on creating awareness and qualified sales pipeline rather than gated lead counts alone.',
            example: 'Combining educational LinkedIn video, comparison SEO, and ungated ROI calculators.',
          },
        ],
        sideNotes: [
          {
            title: 'Congratulations',
            body: 'Original curriculum curated by RD Station™ — English Mastery Edition built by Kwame Sarpong™. Share your certificate on LinkedIn and tag your journey!',
            kind: 'field-tip',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-11',
      company: 'RD Station',
      roleTitle: 'Digital Marketing Coordinator (Final Loop)',
      title: 'Capstone Interview: Presenting Your Portfolio in 5 Minutes',
      difficulty: 'Executive',
      businessModel: 'Full-Funnel Digital Marketing Career Portfolio',
      scenario: [
        'In the final round interview, the VP of Marketing says: “Walk me through one project you built from scratch, how you measured success, and what you would optimize in Month 2.”',
      ],
      metrics: [
        { label: 'Presentation Time', value: '5 minutes', note: 'Crisp executive pitch' },
        { label: 'Portfolio Artifacts', value: '4 projects', note: 'Full-funnel proof' },
      ],
      stakeholders: [
        { name: 'VP of Marketing', role: 'Hiring Manager', priority: 'Hire a structured, data-literate self-starter', sentiment: 'Curiously testing depth' },
      ],
      jdSkillsTested: ['Portfolio Storytelling', 'Full-Funnel Synthesis', 'Metrics Fluency', 'Self-Awareness'],
      questions: [
        'Summarize your strongest completed module assignment using Problem → Strategy → Execution → Measurement.',
        'Which T-shaped Digital Marketing specialty excites you most—and why?',
      ],
      idealApproach: [
        'Keep the pitch under 4 minutes, lead with the customer problem and numbers, and proactively name 1 thing you would A/B test next.',
      ],
    },
    rolePlay: {
      id: 'dm-rp-11',
      title: 'Final Digital Marketing Manager Mock Interview',
      company: 'RD Station',
      persona: 'Hiring Manager (VP of Marketing)',
      objective: 'Demonstrate full-funnel mastery, commercial awareness, and humble adaptability in a live interview.',
      brief: 'Answer the classic final-round question balancing creativity, funnel metrics, and Sales alignment.',
      steps: [
        {
          id: 'dm-rp-11-s1',
          speaker: 'VP of Marketing',
          role: 'Hiring Manager',
          message: 'We have great social media followers, yet revenue is flat. If I hire you on Monday, what’s your first priority in Week 1?',
          contextHint: 'Skip “post more content”—diagnose the funnel leak from traffic to Sales follow-up first.',
          choices: [
            {
              label: 'Audit full-funnel conversion, UTMs, follow-up speed & Sales SLA first',
              quality: 'strong',
              responsePreview: 'Before creating a single new post, I’d audit the path from social visit to closed deal: check GA4 conversion rates, verify UTMs, test landing page friction and WhatsApp/email response speed, and sync with Sales on lead quality. Fixing the biggest conversion leak unlocks immediate revenue from the audience you already have.',
              feedback: 'Hire-on-the-spot answer! Strategic, analytical, and tied directly to revenue.',
              customerReaction: 'That’s exactly the mindset we need. Most candidates just pitch new viral content ideas.',
            },
            {
              label: 'Launch a paid retargeting ad campaign right away',
              quality: 'acceptable',
              responsePreview: 'I’d set up Meta retargeting ads aimed at our followers immediately.',
              feedback: 'Decent tactical idea, but always audit landing conversion and tracking before spending budget.',
              customerReaction: 'Retargeting helps—just make sure our checkout page isn’t broken first.',
            },
            {
              label: 'Increase posting to twice per day',
              quality: 'weak',
              responsePreview: 'I’d double our posting frequency and chase trending audio.',
              feedback: 'More top-of-funnel noise rarely solves flat revenue when conversion is broken.',
              customerReaction: 'We already have plenty of followers—we need actual customers.',
            },
          ],
        },
      ],
      debriefPoints: [
        'Senior-sounding answers always diagnose conversion and revenue alignment before proposing more activity.',
      ],
    },
    assignment: {
      id: 'dm-as-11',
      title: 'Final Digital Marketing Capstone Portfolio Summary',
      deliverableType: 'Portfolio Showcase Doc',
      estimatedTime: '35 min',
      brief: 'Write your executive Portfolio Introduction and summarize your 4 strongest course projects ready to share on LinkedIn, GitHub, or your personal site.',
      requirements: [
        '3-sentence About Me pitch defining your T-shaped marketing strength.',
        'Summary of 4 completed projects (Problem → Strategy → Deliverable → Metric).',
        'Link or reflection on completing the Final Certification Exam.',
      ],
      rubric: [
        'Crisp, confident, jargon-free positioning.',
        'Every project highlights measurable impact or clear KPI targets.',
        'Ready to publish publicly.',
      ],
      template: `# Digital Marketing Portfolio — [Your Name]\n\n## About Me\n(3 sentences summarizing your strengths & target role)\n\n## Featured Projects\n### 1. Buyer Persona & 90-Day Strategy\n- Problem:\n- Strategy:\n- Deliverable:\n- Target Metric:\n\n### 2. Channel Prioritization & Content/SEO Map\n...\n\n### 3. Landing Page Spec & Email/WhatsApp Automation\n...\n\n### 4. Smarketing SLA, ROI Report & AI Playbook\n...\n\n## Contact & Links\n- LinkedIn:\n- Email:\n`,
      portfolioTip: 'Export your complete portfolio from Portfolio Hub (.md), attach your Certificate of Completion, and announce your milestone on LinkedIn!',
    },
  },
];
