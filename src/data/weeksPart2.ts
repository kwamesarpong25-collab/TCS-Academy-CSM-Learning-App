import { WeekModule } from '../types/course';

export const weeksPart2: WeekModule[] = [
  {
    week: 5,
    title: 'Relationship',
    shortTitle: 'Relationship',
    subtitle: 'Email Marketing, WhatsApp Automation, Instagram/Messenger/Telegram & Drip Flows',
    track: 'Relationship',
    icon: 'mail',
    accentColor: 'border-t-rose-500',
    iconBg: 'bg-rose-50',
    iconText: 'text-rose-700',
    accentHex: '#F43F5E',
    primaryCompany: 'ActiveCampaign',
    lessons: [
      {
        id: 'm5-l1',
        title: 'Relationship Marketing Pillars & Core Owned Channels',
        readTime: '8 min',
        summary: 'Why capturing a lead is only halftime—and how consistent value-first communication turns cold subscribers into warm buyers.',
        sections: [
          {
            heading: 'Most Leads Are Not Ready to Buy Today',
            paragraphs: [
              'Roughly 3% of prospects entering your funnel are ready to buy right now; the remaining 97% need trust, timing, and education. Relationship Marketing keeps your brand top-of-mind respectfully through automated, personalized sequences across Email, WhatsApp, Instagram DMs, Facebook Messenger, and Telegram.',
            ],
            table: {
              headers: ['Channel', 'Strength', 'Ideal Use Case', 'Cadence Guardrail'],
              rows: [
                ['Email Marketing', 'High depth, owned list, rich segmentation', 'Onboarding drips, newsletters, B2B nurture', '1–3x / week max'],
                ['WhatsApp Business', '90%+ open rates, instant conversational replies', 'Reminders, hot lead follow-up, opt-in alerts', 'Short, high-value, opt-in only'],
                ['Instagram DMs / Messenger', 'Seamless from Reels & comment triggers', 'Delivering lead magnets via keyword reply', 'Instant trigger + human handoff'],
                ['Telegram Channels', 'Broadcast communities with zero algorithm throttle', 'Niche communities & exclusive updates', 'Predictable weekly digest'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'Relationship channels protect you from algorithm shifts and lower acquisition waste.',
          'Always earn explicit opt-in consent before messaging on Email or WhatsApp.',
        ],
        terms: [
          {
            term: 'Lead Nurturing',
            definition: 'Automated, relevant education delivered over time to move leads from early interest toward purchase readiness.',
            example: 'A 4-email welcome flow turning checklist downloaders into booked demos.',
          },
          {
            term: 'Segmentation',
            definition: 'Splitting your contact list into smaller groups based on traits or behavior so every message feels tailored.',
            example: 'Sending SaaS case studies only to subscribers who tagged “B2B” on signup.',
          },
        ],
        sideNotes: [
          {
            title: 'Golden Rule',
            body: 'If every message says “Buy now,” unsubscribes spike. Follow a 3:1 rhythm: three helpful insights or stories for every direct sales ask.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm5-l2',
        title: 'Email Marketing Mastery & Deliverability Basics',
        readTime: '9 min',
        summary: 'Write subject lines that earn opens, protect sender reputation (SPF/DKIM/DMARC), and measure opens, clicks, and revenue per email.',
        sections: [
          {
            heading: 'Inside a High-Performing Email',
            paragraphs: [
              'Every great marketing email serves ONE reader, ONE promise, and ONE primary call-to-action. Pair a crisp 35–50 character subject line with complementary preview text, scannable short paragraphs, and clear unsubscribe links.',
            ],
            bullets: [
              'Deliverability essentials: Authenticate your sending domain with SPF, DKIM, and DMARC so emails land in Primary instead of Spam.',
              'List hygiene: Remove unengaged contacts after 90–120 days of zero opens or clicks to protect domain reputation.',
              'Metrics that matter: Click-Through Rate (CTR), Click-to-Open Rate (CTOR), Unsubscribe Rate (<0.3%), and Revenue per Subscriber.',
            ],
          },
        ],
        keyTakeaways: [
          'Never buy email lists—cold spam tanks deliverability and violates privacy laws.',
          'Track clicks and replies, not just open rates (which can be inflated by privacy proxies).',
        ],
        terms: [
          {
            term: 'Deliverability',
            definition: 'The ability of your emails to reach subscribers’ actual inboxes rather than bouncing or landing in Spam.',
            example: 'Configuring DKIM/SPF and cleaning bounced emails keeps deliverability above 98%.',
          },
          {
            term: 'CTOR (Click-to-Open Rate)',
            definition: 'Percentage of email openers who clicked a link—measures how persuasive your email body and CTA are.',
            formula: '(Unique Clicks ÷ Unique Opens) × 100',
            example: '40 clicks from 200 opens = 20% CTOR.',
          },
        ],
        sideNotes: [
          {
            title: 'RD Station Practice',
            body: 'Before launching broadcasts, A/B test two subject lines on 15% of your list—let the winner automatically send to the remaining 85%.',
            kind: 'playbook',
          },
        ],
      },
      {
        id: 'm5-l3',
        title: 'WhatsApp Automation & Building Your First Nurture Flow',
        readTime: '9 min',
        summary: 'Design trigger → delay → condition → action workflows combining Email and WhatsApp without spamming your audience.',
        sections: [
          {
            heading: 'Anatomy of an Automated Nurture Flow',
            paragraphs: [
              'Modern platforms like RD Station Marketing, ActiveCampaign, and HubSpot let you map visual customer journeys in minutes:',
            ],
            steps: [
              { title: 'Trigger', detail: 'Lead submits the “Free ROI Guide” form (or comments a keyword on Instagram).' },
              { title: 'Action 1 (Instant)', detail: 'Send Email #1 delivering the guide immediately + add tag “Lead-ROI-Guide”.' },
              { title: 'Wait 2 Days + Condition', detail: 'Check: Did they click the guide link? If yes, send a relevant case study. If no, resend with a simpler hook.' },
              { title: 'WhatsApp Touch (Opt-in)', detail: 'Send a concise, personalized WhatsApp check-in: “Hi Alex, did the ROI template open cleanly? Want help plugging in your numbers?”' },
              { title: 'Goal Exit / Handoff', detail: 'When the lead books a call or hits MQL score, exit the nurture flow automatically and notify Sales.' },
            ],
          },
        ],
        keyTakeaways: [
          'Always configure a Goal Exit condition so leads who already bought stop receiving sales nurture emails.',
          'Keep WhatsApp automation short, conversational, and tied strictly to user opt-in.',
        ],
        terms: [
          {
            term: 'Marketing Automation',
            definition: 'Using software rules to trigger personalized emails, messages, tags, and tasks automatically based on user behavior.',
            example: 'Tagging a lead “High Intent” automatically when they view the Pricing page twice.',
          },
          {
            term: 'WhatsApp Business API',
            definition: 'Meta’s official interface allowing businesses to send approved template notifications and build CRM-synced automated chats.',
            example: 'Sending automated webinar reminders 1 hour before start time to opted-in attendees.',
          },
        ],
        sideNotes: [
          {
            title: 'Compliance Warning',
            body: 'Unauthorized bulk blasting on WhatsApp risks permanent number bans. Use approved templates, clear opt-ins, and instant “STOP” opt-out handling.',
            kind: 'warning',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-5',
      company: 'ActiveCampaign',
      roleTitle: 'Lifecycle & Email Automation Specialist',
      title: 'Reviving 14,000 Dormant Leads With Email + WhatsApp Flows',
      difficulty: 'Intermediate',
      businessModel: 'Email Marketing & Customer Experience Automation SaaS',
      scenario: [
        'LearnLoop, an online coding bootcamp, collected 14,000 webinar leads over the past 12 months—yet only sends one generic monthly newsletter with a 1.1% click rate. Zero automated welcome or WhatsApp follow-ups exist.',
        'Cohort enrollment drops 18% quarter over quarter while paid ad costs keep rising.',
      ],
      metrics: [
        { label: 'Un-nurtured Leads', value: '14,000', note: 'Sitting idle in CRM' },
        { label: 'Newsletter CTR', value: '1.1%', note: 'Generic blasts' },
        { label: 'Unsubscribe Spike', value: '0.9%', note: 'Above 0.3% benchmark' },
      ],
      stakeholders: [
        { name: 'Sofia Alves', role: 'Growth Lead', priority: 'Generate 120 enrollments from owned list', sentiment: 'Motivated' },
        { name: 'Marcus Reed', role: 'Admissions Lead', priority: 'Speak only with warm, replied leads', sentiment: 'Burned out from cold calls' },
      ],
      jdSkillsTested: ['Email Segmentation', 'Nurture Flow Design', 'WhatsApp Automation', 'Deliverability Hygiene'],
      questions: [
        'How would you segment the 14,000 leads before sending a single re-engagement email?',
        'Map out a 5-step welcome + WhatsApp automation flow for new webinar registrants.',
        'What Goal Exit rule prevents already-enrolled students from getting sales pitches?',
      ],
      idealApproach: [
        'Split contacts into Active (opened last 90d), Warm-Dormant (90–180d), and Cold (180d+)—suppress unengaged bounces first to protect deliverability.',
        'Run a 3-email “Are you still learning?” re-permission sequence offering a fresh 2027 career guide.',
        'Add instant WhatsApp reminders (opt-in) 24h and 1h before live webinars to double show-up rates.',
      ],
    },
    rolePlay: {
      id: 'dm-rp-5',
      title: 'Handling Rising Unsubscribes Without Stopping Email Marketing',
      company: 'ActiveCampaign',
      persona: 'Sofia Alves, Growth Lead at LearnLoop',
      objective: 'Diagnose why unsubscribes spiked and pitch a segmented nurture strategy instead of pausing email.',
      brief: 'After a generic promotional blast triggered 130 unsubscribes, Sofia wants to stop emailing the list entirely. Steer her toward smart segmentation and deliverability.',
      steps: [
        {
          id: 'dm-rp-5-s1',
          speaker: 'Sofia Alves',
          role: 'Growth Lead',
          message: 'Yesterday’s promo email got 130 unsubscribes and two spam complaints. Maybe we should shut down email completely and just run more Instagram ads.',
          contextHint: 'Calm her down, diagnose the root cause (unsegmented blasts), and propose segmentation.',
          choices: [
            {
              label: 'Reframe unsubscribes as a targeting issue & propose segmentation',
              quality: 'strong',
              responsePreview: 'Totally understand why that stung—but pausing email kills our lowest-CAC channel. Those unsubscribes happened because we sent a hard promo to 14,000 cold leads all at once. Let’s pause cold blasts, segment active openers, and switch to a 3:1 value-first welcome flow.',
              feedback: 'Spot on! You protected the highest-ROI owned channel and diagnosed the real cause calmly.',
              customerReaction: 'That makes a lot more sense. I’d rather fix our segmentation than pay double on Instagram ads.',
            },
            {
              label: 'Tell her unsubscribes are totally normal',
              quality: 'acceptable',
              responsePreview: 'People unsubscribe all the time—it’s actually good to clean the list.',
              feedback: 'Partly true, but dismissing spam complaints without fixing targeting risks domain blacklisting.',
              customerReaction: 'True, but spam complaints still worry me—what’s our fix?',
            },
            {
              label: 'Agree to pause email for 60 days',
              quality: 'weak',
              responsePreview: 'Good call, let’s turn off all emails for two months and shift budget to ads.',
              feedback: 'Abandoning owned media leaves revenue on the table and lets the domain go cold.',
              customerReaction: 'Okay, hopefully Instagram ads can carry our next cohort alone.',
            },
          ],
        },
      ],
      debriefPoints: [
        'High unsubscribes usually signal missing segmentation or broken value-to-pitch balance—not that “email is dead.”',
        'Protecting sender reputation early prevents costly deliverability recovery later.',
      ],
    },
    assignment: {
      id: 'dm-as-5',
      title: '5-Step Multi-Channel Nurture Automation Flow',
      deliverableType: 'Automation Blueprint',
      estimatedTime: '45 min',
      brief: 'Design a complete automated nurture journey combining Email and opt-in WhatsApp messages from initial lead magnet signup to booked call/purchase.',
      requirements: [
        'Clear Trigger, Segmentation Tag, and Goal Exit condition.',
        '5 timed steps (Day 0 to Day 10) specifying Channel, Subject/Hook, Core Value, and CTA.',
        'Conditional branch (If clicked link vs. If did not open).',
        '1 short WhatsApp opt-in message copy under 40 words.',
      ],
      rubric: [
        'Logical timing and respectful 3:1 value-to-ask balance.',
        'Clean branching logic and Goal Exit rule.',
        'Deliverability and opt-in compliance addressed.',
      ],
      template: `# 5-Step Multi-Channel Nurture Flow\n\n- **Trigger:**\n- **Entry Tag:**\n- **Goal Exit Condition:**\n\n## Flow Sequence\n| Step | Day | Channel | Subject / First Line | Core Value | CTA |\n| :-: | :-: | --- | --- | --- | --- |\n| 1 | Day 0 | Email | | | |\n| 2 | Day 2 | Email | | | |\n| 3 | Day 4 | Branch Check | Clicked Step 1/2? | Yes → Case Study / No → Resend | |\n| 4 | Day 7 | WhatsApp (opt-in) | | | |\n| 5 | Day 10 | Email | | | |\n\n## Deliverability Checklist\n- SPF/DKIM/DMARC verified?\n- Clear unsubscribe / STOP handling?\n`,
      portfolioTip: 'Draw the flow visually in Whimsical, Miro, or Canva and embed it with this table to show MOps mastery.',
    },
  },
  {
    week: 6,
    title: 'Sales & Marketing Alignment',
    shortTitle: 'Sales Alignment',
    subtitle: 'Marketing as a Sales Lever, MQL/SAL/SQL, Lead Scoring & Smarketing SLAs',
    track: 'Revenue',
    icon: 'handshake',
    accentColor: 'border-t-emerald-600',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-700',
    accentHex: '#059669',
    primaryCompany: 'RD Station',
    lessons: [
      {
        id: 'm6-l1',
        title: 'Digital Marketing as a Revenue Lever (Smarketing)',
        readTime: '8 min',
        summary: 'Eliminate the classic Marketing vs. Sales blame game by aligning around shared pipeline definitions and revenue targets.',
        sections: [
          {
            heading: 'Why Misaligned Teams Lose Deals',
            paragraphs: [
              'Marketing celebrates 500 ebook downloads while Sales complains “these leads are garbage.” This friction happens when teams measure completely different goals. When Marketing and Sales operate as one revenue team (“Smarketing”), Marketing focuses on qualified pipeline and Sales follows up fast with full context.',
            ],
            table: {
              headers: ['Stage', 'Definition', 'Owner'],
              rows: [
                ['Lead', 'Any identified contact who converted on a form/asset', 'Marketing'],
                ['MQL (Marketing Qualified Lead)', 'Matches ICP + shows strong buying engagement', 'Marketing → Sales'],
                ['SAL (Sales Accepted Lead)', 'Sales confirms fit and begins active outreach', 'Sales (SDR/BDR)'],
                ['SQL (Sales Qualified Lead)', 'Verified budget, need, authority & timeline (e.g., BANT)', 'Sales (AE)'],
                ['Customer', 'Closed-won revenue & handed off to Customer Success', 'Sales → CS'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'Leads do not pay salaries—qualified pipeline and closed revenue do.',
          'Shared lifecycle definitions inside the CRM eliminate 80% of cross-team arguments.',
        ],
        terms: [
          {
            term: 'MQL vs. SQL',
            definition: 'MQL is a marketing-vetted lead ready for sales review; SQL is a sales-vetted prospect ready for an active sales deal.',
            example: 'A VP who downloads a checklist + visits Pricing = MQL; after confirming budget on discovery = SQL.',
          },
          {
            term: 'Smarketing',
            definition: 'Deep operational alignment between Sales and Marketing around shared revenue goals, definitions, and feedback loops.',
            example: 'Holding a weekly 20-minute sync reviewing MQL-to-SQL acceptance rates.',
          },
        ],
        sideNotes: [
          {
            title: 'Speed-to-Lead Stat',
            body: 'Calling or messaging a warm demo request within 5–15 minutes dramatically boosts qualification rates compared to waiting 24 hours.',
            kind: 'jd-insight',
          },
        ],
      },
      {
        id: 'm6-l2',
        title: 'Lead Scoring Model (Interactive Lab)',
        readTime: '8 min',
        summary: 'Combine Explicit Profile Fit (who they are) with Implicit Behavior (what they do) to automatically spot sales-ready leads.',
        sections: [
          {
            heading: 'Two Halves of Every Lead Score',
            paragraphs: [
              'A great Lead Scoring model never scores clicks alone—a student reading 10 blog posts is engaged but cannot buy enterprise software. Combine Fit (A–D) with Interest (numeric points).',
            ],
            bullets: [
              'Fit / Explicit Signals: Job title (+20 VP/Director), company size (+15 50+ employees), work email (+10), personal @gmail.com (-10).',
              'Interest / Implicit Signals: Requested demo (+40), visited Pricing page (+20), clicked case study (+10), unsubscribed (-25).',
            ],
          },
        ],
        keyTakeaways: [
          'Always include negative scores (students, competitors, generic emails) so Sales stays sharp.',
          'Review closed-won deals quarterly and recalibrate weights to reflect real buying patterns.',
        ],
        terms: [
          {
            term: 'Lead Scoring',
            definition: 'Assigning quantitative points and fit grades to leads automatically so Sales prioritizes the highest-intent buyers first.',
            example: 'Auto-routing any lead with Fit ≥ B and Score ≥ 60 straight to an SDR.',
          },
        ],
        sideNotes: [
          {
            title: 'Try the Lab',
            body: 'Build and stress-test your own Fit + Behavior Lead Scoring model directly below.',
            kind: 'field-tip',
          },
        ],
        embeddedLab: 'lead-scoring',
      },
      {
        id: 'm6-l3',
        title: 'Drafting a Mutual Marketing–Sales SLA',
        readTime: '7 min',
        summary: 'Write a 1-page Service Level Agreement covering MQL targets, response speed, follow-up attempts, and closed-loop CRM feedback.',
        sections: [
          {
            heading: 'What Belongs in Every SLA',
            paragraphs: [
              'An SLA works both ways: Marketing commits to lead quality and volume; Sales commits to rapid outreach and structured disposition notes inside the CRM so Marketing learns which campaigns actually close.',
            ],
            bullets: [
              'Marketing commitment: Deliver X qualified MQLs/month meeting agreed ICP + score threshold.',
              'Sales commitment: First outreach within 2 business hours; minimum 5 multi-channel touches before recycling.',
              'Closed-loop feedback: Mandatory rejection reasons (No Budget, Bad Fit, No Response, Timing) logged in the CRM.',
            ],
          },
        ],
        keyTakeaways: [
          'Without closed-loop CRM feedback, Marketing keeps optimizing for cheap clicks instead of revenue.',
        ],
        terms: [
          {
            term: 'SLA (Service Level Agreement)',
            definition: 'A written mutual commitment defining lead quality standards, response times, and accountability between Marketing and Sales.',
            example: '“Sales contacts every Demo MQL in <2 hours and logs feedback within 5 days.”',
          },
        ],
        sideNotes: [
          {
            title: 'RD Station CRM Synergy',
            body: 'Syncing RD Station Marketing with a CRM (RD CRM, HubSpot, Salesforce) lets SDRs see every page visited and email opened before dialing.',
            kind: 'playbook',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-6',
      company: 'RD Station',
      roleTitle: 'Revenue Operations / Demand Gen Manager',
      title: 'Ending the MQL Blame Game Between Marketing and Sales',
      difficulty: 'Intermediate',
      businessModel: 'Integrated Marketing Automation & Sales CRM Suite',
      scenario: [
        'NovaFreight’s Marketing team delivered 320 leads last month, yet Sales only accepted 28 of them (8.7% acceptance) and took an average of 31 hours to send the first follow-up email.',
        'You must introduce a Fit + Behavior Lead Scoring threshold and negotiate a crisp 1-page Smarketing SLA.',
      ],
      metrics: [
        { label: 'Monthly Leads', value: '320', note: 'All sent to Sales raw' },
        { label: 'MQL Acceptance Rate', value: '8.7%', note: 'Target: 40%+' },
        { label: 'Avg Response Time', value: '31 hours', note: 'Target: ≤ 2 hours' },
      ],
      stakeholders: [
        { name: 'Derek Chen', role: 'Sales Director', priority: 'Stop SDRs chasing unqualified downloads', sentiment: 'Frustrated' },
        { name: 'Nina Costa', role: 'Demand Gen Lead', priority: 'Get fast feedback & real pipeline credit', sentiment: 'Defensive' },
      ],
      jdSkillsTested: ['Lead Scoring Design', 'MQL/SQL Governance', 'SLA Negotiation', 'Closed-Loop CRM Reporting'],
      questions: [
        'Design the exact MQL gate (minimum Fit + Behavior points) so SDRs stop receiving students and personal emails.',
        'Write 2 mutual commitments for Marketing and 2 for Sales inside the SLA.',
        'List 4 CRM rejection reason codes Sales must pick from when disqualifying an MQL.',
      ],
      idealApproach: [
        'Keep top-of-funnel ebook downloaders inside automated email nurture; only route leads scoring ≥60 points or requesting a demo straight to Sales.',
        'Commit Sales to ≤2-hour response time on high-intent hand-raisers and weekly 20-minute review meetings.',
        'Standardize closed-loop CRM fields so Marketing tracks SQLs and revenue—not raw form fills.',
      ],
    },
    rolePlay: {
      id: 'dm-rp-6',
      title: 'Negotiating a Marketing–Sales SLA With the Sales Director',
      company: 'RD Station',
      persona: 'Derek Chen, Sales Director at NovaFreight',
      objective: 'Turn finger-pointing into a measurable SLA with fast response times and clear CRM feedback.',
      brief: 'Derek blames Marketing for “terrible leads,” while SDRs are taking 31 hours to respond. Find common ground and lock in mutual commitments.',
      steps: [
        {
          id: 'dm-rp-6-s1',
          speaker: 'Derek Chen',
          role: 'Sales Director',
          message: 'Your team sent my SDRs 320 leads last month and 90% of them were students or tiny shops. Why should my team rush to call them?',
          contextHint: 'Own the noise problem directly, then tie higher lead quality to faster SDR follow-up.',
          choices: [
            {
              label: 'Propose filtering raw downloads out & locking a 2-hour SLA on real MQLs',
              quality: 'strong',
              responsePreview: 'You’re right—routing every ebook download to your SDRs wasted their time. Starting Monday, we’ll filter those with Fit + Behavior scoring so only ICP buyers hitting 60+ points reach Sales. In exchange, can we agree your team hits those hot MQLs within 2 hours and logs a quick rejection code?',
              feedback: 'Textbook Smarketing leadership: accountability first, balanced mutual SLA second.',
              customerReaction: 'If you filter out the junk first, I’ll personally hold my SDRs to under 2 hours on real MQLs.',
            },
            {
              label: 'Push back on his 31-hour response time first',
              quality: 'acceptable',
              responsePreview: 'Even good leads go cold when your reps wait 31 hours to call them.',
              feedback: 'Factually accurate, though leading with blame triggers defensiveness.',
              customerReaction: 'My reps wait because they got tired of calling bad numbers.',
            },
            {
              label: 'Promise 500 leads next month instead',
              quality: 'weak',
              responsePreview: 'We’ll double ad spend and send 500 leads next month so there are more winners.',
              feedback: 'More unqualified noise only makes the problem and CAC worse.',
              customerReaction: 'Please don’t—my team can barely handle 320.',
            },
          ],
        },
      ],
      debriefPoints: [
        'Start alignment conversations by validating Sales’ real pain—quality always beats raw volume.',
        'Shared CRM rejection reasons turn conflict into weekly optimization data.',
      ],
    },
    assignment: {
      id: 'dm-as-6',
      title: 'Lead Scoring Model & 1-Page Marketing–Sales SLA',
      deliverableType: 'RevOps SLA Document',
      estimatedTime: '45 min',
      brief: 'Draft a production-ready Lead Scoring table and mutual Marketing–Sales SLA ready to paste into Notion or a CRM onboarding deck.',
      requirements: [
        'At least 4 explicit Fit signals and 5 implicit Behavior signals (include negative scores).',
        'Clear MQL threshold and routing action.',
        'Mutual SLA commitments for both Marketing and Sales (including response speed and touch count).',
        '4 standardized CRM disqualification reason codes.',
      ],
      rubric: [
        'Balanced scoring prevents unqualified noise.',
        'Measurable, enforceable SLA timelines.',
        'Clear closed-loop feedback process included.',
      ],
      template: `# Lead Scoring Model & Smarketing SLA\n\n## Lifecycle Definitions\n- Lead:\n- MQL:\n- SAL:\n- SQL:\n\n## Lead Scoring Table\n| Signal | Type (Fit/Behavior) | Points |\n| --- | --- | :---: |\n| | | |\n\n- **MQL Routing Threshold:**\n\n## Mutual SLA Commitments\n- **Marketing Commits To:**\n- **Sales Commits To:**\n- **Response Speed Target:**\n\n## CRM Disqualification Reason Codes\n1. \n2. \n3. \n4. \n`,
      portfolioTip: 'Including RevOps/SLA documentation separates senior-thinking marketers from tactical poster-makers.',
    },
  },
  {
    week: 7,
    title: 'Analysis & Marketing Metrics',
    shortTitle: 'Analysis & Metrics',
    subtitle: '10 Daily Metrics, Full-Funnel KPIs, Channel Efficiency, GA4 & Proving ROI',
    track: 'Analytics',
    icon: 'chart',
    accentColor: 'border-t-cyan-500',
    iconBg: 'bg-cyan-50',
    iconText: 'text-cyan-700',
    accentHex: '#06B6D4',
    primaryCompany: 'Google Analytics',
    lessons: [
      {
        id: 'm7-l1',
        title: 'Data Analysis & The 10 Core Digital Marketing Metrics',
        readTime: '10 min',
        summary: 'Move past vanity metrics (likes, impressions) to track the 10 daily KPIs that prove real pipeline efficiency and profitability.',
        sections: [
          {
            heading: 'Vanity Metrics vs. Decision Metrics',
            paragraphs: [
              'Likes and raw page views feel good, but they never pay rent. Great marketers track connected ratios from top of funnel all the way to net revenue.',
            ],
            table: {
              headers: ['Metric', 'Formula', 'What It Diagnoses'],
              rows: [
                ['1. Sessions / Traffic', 'Total site visits (GA4)', 'Channel reach & attraction volume'],
                ['2. CTR', '(Clicks ÷ Impressions) × 100', 'Ad & headline pull strength'],
                ['3. CPC', 'Spend ÷ Clicks', 'Auction competitiveness'],
                ['4. Visitor → Lead CVR', '(Leads ÷ Sessions) × 100', 'Landing page & offer fit'],
                ['5. CPL', 'Spend ÷ Leads', 'Acquisition cost per contact'],
                ['6. MQL → SQL Rate', '(SQLs ÷ MQLs) × 100', 'Lead quality & targeting precision'],
                ['7. Win Rate', '(Customers ÷ SQLs) × 100', 'Sales conversion effectiveness'],
                ['8. CAC', '(Marketing + Sales Spend) ÷ Customers', 'Total cost to acquire 1 customer'],
                ['9. LTV', 'Avg Revenue × Gross Margin × Lifespan', 'Value of a customer over time'],
                ['10. ROI / ROAS', '(Net Profit ÷ Cost) × 100 / Rev ÷ Ad Spend', 'Overall investment return'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'Diagnose funnel leaks one ratio at a time: low CTR = weak hook, low CVR = weak offer/page, low MQL→SQL = weak audience fit.',
          'Always measure LTV:CAC ratio—healthy SaaS/growth businesses aim for ≥ 3:1.',
        ],
        terms: [
          {
            term: 'CAC (Customer Acquisition Cost)',
            definition: 'Total marketing and sales cost required to acquire one new paying customer.',
            formula: 'Total Acquisition Cost ÷ New Customers',
            example: '$10,000 spent to win 20 customers = $500 CAC.',
          },
          {
            term: 'ROAS vs. ROI',
            definition: 'ROAS tracks gross ad revenue per dollar of ad spend; ROI measures true net profit after ALL costs.',
            formula: 'ROAS = Revenue ÷ Ad Spend | ROI = (Net Profit ÷ Total Cost) × 100',
            example: '4x ROAS means $4 revenue per $1 ad spend—profitable only if margins support it.',
          },
          {
            term: 'LTV (Lifetime Value)',
            definition: 'Total gross profit a business earns from one customer across their entire relationship.',
            example: '$100/mo × 80% margin × 24 months = $1,920 LTV.',
          },
        ],
        sideNotes: [
          {
            title: 'Executive Tip',
            body: 'CFOs trust ROI and payback period far more than impressions or follower counts. Lead every report with revenue impact first.',
            kind: 'jd-insight',
          },
        ],
      },
      {
        id: 'm7-l2',
        title: 'Funnel & ROI Simulator (Interactive Lab)',
        readTime: '7 min',
        summary: 'Stress-test how small gains in CTR, landing page CVR, or lead-to-close rate compound dramatically into revenue and ROI.',
        sections: [
          {
            heading: 'Why Fixing One Bottleneck Beats Doubling Ad Spend',
            paragraphs: [
              'If your landing page converts at 5%, doubling ad budget doubles waste. Lifting CVR from 5% to 10% gives you the exact same lead growth for $0 extra media spend.',
            ],
          },
        ],
        keyTakeaways: [
          'Use interactive modeling before pitching any budget increase to leadership.',
        ],
        terms: [
          {
            term: 'Funnel Velocity',
            definition: 'How quickly a qualified lead moves from initial discovery to closed-won revenue.',
            example: 'Shortening sales cycles from 60 days to 30 days doubles pipeline throughput.',
          },
        ],
        sideNotes: [
          {
            title: 'Try It Now',
            body: 'Adjust spend, CPC, CVR, and close rate below to see instant CPL, CAC, ROAS, and Net ROI recalculations.',
            kind: 'field-tip',
          },
        ],
        embeddedLab: 'funnel-roi',
      },
      {
        id: 'm7-l3',
        title: 'UTM Tagging, GA4 Key Events & Attribution Basics',
        readTime: '8 min',
        summary: 'Stop showing “Direct / Unassigned” in GA4 by tagging every campaign URL cleanly and tracking meaningful conversion events.',
        sections: [
          {
            heading: 'Clean Tracking Starts With UTMs',
            paragraphs: [
              'UTM parameters are tiny query tags attached to campaign links so GA4 knows exactly which email, ad, or social post drove each visit and sale. Consistent lowercase naming keeps reports spotless.',
            ],
            bullets: [
              'utm_source: Platform sending traffic (linkedin, google, newsletter, whatsapp).',
              'utm_medium: Channel category (cpc, email, organic_social, referral).',
              'utm_campaign: Specific initiative (q2_webinar_launch, free_checklist).',
              'utm_content: Creative variant for A/B testing (video_hook_a, banner_b).',
            ],
          },
        ],
        keyTakeaways: [
          'Never use UTM tags on internal website links—it breaks attribution sessions.',
          'Always use lowercase, consistent conventions (e.g., always “linkedin”, never mixing “LinkedIn” and “LI”).',
        ],
        terms: [
          {
            term: 'UTM Parameters',
            definition: 'Structured URL tags that pass campaign source, medium, and name directly into analytics tools like GA4.',
            example: '?utm_source=linkedin&utm_medium=social&utm_campaign=launch_2027',
          },
          {
            term: 'Attribution Model',
            definition: 'The rule deciding which marketing touchpoint receives credit when a customer converts after multiple visits.',
            example: 'Last-click credits only the final search ad; data-driven shares credit across earlier YouTube/email touches.',
          },
        ],
        sideNotes: [
          {
            title: 'Interactive UTM Tool',
            body: 'Jump straight to the UTM Link Builder inside Interactive Labs anytime you launch a real campaign.',
            kind: 'playbook',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-7',
      company: 'Google Analytics',
      roleTitle: 'Marketing Analytics Specialist',
      title: 'Diagnosing a 0.8x ROAS Campaign Before Cutting Budget',
      difficulty: 'Advanced',
      businessModel: 'Web Analytics, Event Tracking & Attribution Platform (GA4)',
      scenario: [
        'PeakGear, an outdoor gear e-commerce store, spent $12,000 across Meta Ads and Google Search last month and generated only $9,600 in attributed sales (0.8x ROAS). The CEO wants to turn off all ads tomorrow.',
        'Looking inside GA4, you spot: Meta CTR is strong (2.4%) and CPC is low ($0.85), yet 84% of mobile shoppers abandon the product page before adding to cart—and email links have zero UTM tags.',
      ],
      metrics: [
        { label: 'Total Ad Spend', value: '$12,000', note: 'Meta + Google Search' },
        { label: 'Direct Revenue', value: '$9,600', note: '0.8x ROAS (losing money)' },
        { label: 'Meta Ad CTR', value: '2.4%', note: 'Above benchmark' },
        { label: 'Mobile Bounce', value: '84%', note: 'Landing speed / UX issue' },
      ],
      stakeholders: [
        { name: 'Grant Hayes', role: 'CEO', priority: 'Stop losing cash immediately', sentiment: 'Ready to pause ads' },
        { name: 'Eva Lind', role: 'Paid Media Buyer', priority: 'Prove ads drive interest & fix tracking', sentiment: 'Stressed' },
      ],
      jdSkillsTested: ['Funnel Leak Diagnosis', 'GA4 Attribution', 'UTM Governance', 'ROI Storytelling'],
      questions: [
        'Where is the actual bottleneck in PeakGear’s funnel (ad creative vs. landing experience vs. tracking)?',
        'Calculate PeakGear’s exact break-even ROAS if gross margin is 50%.',
        'Write a 3-point recovery plan to present to the CEO within 24 hours.',
      ],
      idealApproach: [
        'Show the CEO that strong CTR + low CPC proves the ads work; the real leak is mobile page friction (84% bounce) plus missing email UTMs hiding assisted conversions.',
        'At 50% gross margin, break-even ROAS is 2.0x (1 ÷ 0.50).',
        'Fix mobile page speed/checkout, enforce UTMs on every email/WhatsApp link, and pause only underperforming ad sets while optimizing the destination page.',
      ],
    },
    assignment: {
      id: 'dm-as-7',
      title: 'Executive Marketing Metrics & ROI Diagnostic Report',
      deliverableType: 'Analytics Brief',
      estimatedTime: '45 min',
      brief: 'Use the Funnel & ROI Calculator Lab to model a baseline campaign and one improved optimization scenario, then present the business case in a 1-page executive brief.',
      requirements: [
        'Table comparing Baseline vs. Optimized metrics (Spend, Visits, Leads, CPL, Customers, CAC, Revenue, ROAS, Net ROI).',
        'Explain clearly which single funnel lever created the biggest ROI lift.',
        'Include 3 properly formatted lowercase UTM tracking URLs for LinkedIn, Email, and WhatsApp.',
      ],
      rubric: [
        '100% accurate CAC, CPL, ROAS, and ROI formulas.',
        'Clear non-jargon executive narrative tied to revenue.',
        'Clean, consistent UTM tagging syntax.',
      ],
      template: `# Executive Marketing Metrics & ROI Report\n\n## Scenario Comparison\n| Metric | Baseline | Optimized | Change |\n| --- | :---: | :---: | :---: |\n| Monthly Spend | | | |\n| Landing Page CVR | | | |\n| Leads Generated | | | |\n| CPL | | | |\n| New Customers | | | |\n| CAC | | | |\n| Revenue | | | |\n| ROAS | | | |\n| Net ROI | | | |\n\n## Key Bottleneck & Recommendation\n- Primary bottleneck:\n- Highest-ROI fix:\n\n## Standardized UTM Tracking Links\n1. LinkedIn:\n2. Email:\n3. WhatsApp:\n`,
      portfolioTip: 'Pair this report with a screenshot of your Funnel & ROI Calculator numbers—employers love marketers fluent in CFO math.',
    },
  },
  {
    week: 8,
    title: 'AI in Digital Marketing',
    shortTitle: 'AI in Marketing',
    subtitle: 'AI Strategy Systems, AI Agents, Copywriting, Personalization & Human QA',
    track: 'AI & Future',
    icon: 'bot',
    accentColor: 'border-t-violet-500',
    iconBg: 'bg-violet-50',
    iconText: 'text-violet-700',
    accentHex: '#8B5CF6',
    primaryCompany: 'Meta & AI Stack',
    lessons: [
      {
        id: 'm8-l1',
        title: 'Integrating AI Into Your Full-Funnel Strategy',
        readTime: '9 min',
        summary: 'Stop collecting random AI tools—wire AI systematically across Research, Creative Production, Distribution, and Analytics.',
        sections: [
          {
            heading: 'The 3-Layer AI Marketing System',
            paragraphs: [
              'Most teams fail with AI because they generate generic blog spam. Top marketers use AI as a force multiplier layered cleanly across strategy:',
            ],
            table: {
              headers: ['Layer', 'High-Value AI Tasks', 'Human Oversight Required'],
              rows: [
                ['1. Research & Strategy', 'Synthesizing customer reviews, competitor audits, keyword clustering', 'Verify claims & choose positioning'],
                ['2. Content & Creative', 'Drafting outlines, ad hooks, email variants, repurposing transcripts', 'Inject brand voice, real stories & taste'],
                ['3. Automation & Analysis', 'Lead tagging, sentiment scoring, summarizing campaign anomalies', 'Approve budgets, strategy & sensitive replies'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'AI amplifies clear strategy—if your persona and positioning are weak, AI just produces weak copy faster.',
          'Keep a strict human-in-the-loop review before anything hits customers or ad spend.',
        ],
        terms: [
          {
            term: 'Human-in-the-Loop (HITL)',
            definition: 'A workflow where AI drafts or automates execution, and a human reviews factual accuracy, tone, and brand safety before publishing.',
            example: 'AI drafts 5 ad hooks; the marketer checks compliance and selects the top 2 to test.',
          },
          {
            term: 'AI Agent',
            definition: 'An AI workflow capable of executing multi-step tasks autonomously using tools and context (e.g., drafting, tagging, summarizing).',
            example: 'An inbound agent qualifying web chats and booking discovery calls in the CRM.',
          },
        ],
        sideNotes: [
          {
            title: 'RD Station AI Demo Parallel',
            body: 'In RD Station’s AI module, integrated assistants draft landing page copy, email subject lines, and WhatsApp replies directly inside the campaign editor—saving hours per launch.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm8-l2',
        title: 'Prompt Engineering Blueprint for Marketers',
        readTime: '8 min',
        summary: 'Use the R-C-T-C-F prompt framework (Role, Context, Task, Constraints, Format) to turn generic AI answers into sharp campaign assets.',
        sections: [
          {
            heading: 'Copy-Paste Marketing Prompt Formula',
            paragraphs: [
              'Weak prompts get robotic fluff. Feed structured context every time:',
            ],
            codeBlock: {
              label: 'High-Converting Campaign Prompt (R-C-T-C-F)',
              language: 'prompt',
              content: `ROLE: Act as a senior B2B SaaS growth marketer.
CONTEXT: Our buyer persona is a busy dental clinic owner losing bookings due to slow WhatsApp follow-up. Our product replies in <30 seconds automatically.
TASK: Write 3 Meta Ad primary text variants + 1 matching landing page H1 headline.
CONSTRAINTS: Under 65 words per ad. Friendly, direct tone. Ban buzzwords: "revolutionary", "unlock", "game-changer", "elevate".
FORMAT: Present as a clean Markdown table with columns: Hook Angle | Ad Copy | Matching H1.`,
            },
          },
        ],
        keyTakeaways: [
          'Always pass Persona + Proof + Banned Words into marketing prompts.',
          'Ask AI to output tables or structured checklists so drafts move straight into execution.',
        ],
        terms: [
          {
            term: 'Prompt Engineering',
            definition: 'Structuring instructions, context, examples, and constraints clearly so an AI model produces accurate, usable outputs.',
            example: 'Including buyer persona pain points and word limits instead of asking “write an ad.”',
          },
        ],
        sideNotes: [
          {
            title: 'Privacy Rule',
            body: 'Never paste confidential customer PII (emails, phone numbers, invoices) into public free AI tools.',
            kind: 'warning',
          },
        ],
      },
      {
        id: 'm8-l3',
        title: 'Personalization, Creative Testing & Brand Safety',
        readTime: '7 min',
        summary: 'Scale smart ad variations and email personalization safely while protecting brand authenticity and customer trust.',
        sections: [
          {
            heading: 'Speed Up Testing Without Losing Authenticity',
            paragraphs: [
              'Use AI to test 5 distinct value angles (time saved, cost cut, risk avoided, social proof, ease of setup) instead of minor synonym tweaks. Review outputs against factual sources, brand tone, and privacy compliance before launch.',
            ],
          },
        ],
        keyTakeaways: [
          'Test different psychological angles, not just slight word swaps.',
          'Never invent statistics or fake testimonials—always ground copy in verified proof.',
        ],
        terms: [
          {
            term: 'Hallucination (AI)',
            definition: 'When an AI model confidently generates fabricated stats, quotes, or facts that sound plausible.',
            example: 'Always fact-check any percentage or benchmark an AI drafts before publishing.',
          },
        ],
        sideNotes: [
          {
            title: 'Portfolio Advantage',
            body: 'Save your best reusable marketing prompts inside a clean library—recruiters actively ask candidates to demo how they use AI daily.',
            kind: 'jd-insight',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-8',
      company: 'Meta & AI Stack',
      roleTitle: 'AI Marketing Strategist',
      title: 'Halving Campaign Production Time Without Sounding Like a Robot',
      difficulty: 'Intermediate',
      businessModel: 'Paid Social Ecosystem & Modern AI Workflow Stack',
      scenario: [
        'StyleCraft, a D2C apparel brand, needs 12 fresh ad hooks, 4 emails, and 2 landing page variants every week for seasonal drops—but a 2-person team takes 30 hours/week drafting everything manually. Last month they tried unedited AI copy and customers complained it sounded spammy and generic.',
      ],
      metrics: [
        { label: 'Weekly Production', value: '30 hours', note: 'Manual bottlenecks' },
        { label: 'Unedited AI CTR', value: '0.6%', note: 'Down from 1.9% human' },
        { label: 'Target Time Saved', value: '50%+', note: 'Without losing quality' },
      ],
      stakeholders: [
        { name: 'Mia Torres', role: 'Brand Director', priority: 'Protect voice & authentic storytelling', sentiment: 'Skeptical of AI' },
        { name: 'Owen Blake', role: 'Performance Marketer', priority: 'Launch 3x more creative tests weekly', sentiment: 'Eager to adopt AI' },
      ],
      jdSkillsTested: ['AI Workflow Design', 'Prompt Engineering', 'Brand Voice QA', 'Creative Testing'],
      questions: [
        'Build a 4-step AI + Human QA workflow cutting production from 30 hours to <14 hours.',
        'Draft one R-C-T-C-F prompt that protects StyleCraft’s authentic brand voice.',
        'Name 3 strict quality checks before any AI-assisted ad goes live.',
      ],
      idealApproach: [
        'Feed real customer reviews and past winning ads as context inside the prompt—never ask AI to write from a blank slate.',
        'Use AI for rapid angle ideation and first drafts, reserving humans for final storytelling edits and compliance verification.',
        'Run controlled A/B tests comparing AI-assisted human-edited copy against baseline winners.',
      ],
    },
    rolePlay: {
      id: 'dm-rp-8',
      title: 'Winning Brand Director Trust on AI Workflows',
      company: 'Meta & AI Stack',
      persona: 'Mia Torres, Brand Director at StyleCraft',
      objective: 'Show how structured AI + human editing protects brand voice while speeding up creative testing.',
      brief: 'Mia hated last month’s unedited robotic AI ads. Pitch a balanced Human-in-the-Loop workflow she can trust.',
      steps: [
        {
          id: 'dm-rp-8-s1',
          speaker: 'Mia Torres',
          role: 'Brand Director',
          message: 'Last month’s AI ads sounded like every cheap dropshipper on the internet and tanked our CTR. I don’t want AI anywhere near our brand voice.',
          contextHint: 'Validate her reaction—unedited AI really does hurt brands—then propose clear human guardrails.',
          choices: [
            {
              label: 'Agree unedited AI fails & propose human-edited drafts trained on top reviews',
              quality: 'strong',
              responsePreview: 'I completely agree—unedited AI copy hurt us because it had zero context. Here’s our new rule: AI never publishes directly. We feed it real customer reviews and past winning ads to brainstorm angles, then our team edits and approves every word—cutting prep time in half while keeping our true voice.',
              feedback: 'Brilliant executive positioning—you sided with brand quality while keeping efficiency gains.',
              customerReaction: 'As long as nothing publishes without our final edit and real customer phrasing, I’m willing to pilot it for two weeks.',
            },
            {
              label: 'Say AI will keep getting better automatically',
              quality: 'acceptable',
              responsePreview: 'The newer AI models write much better than last year’s versions.',
              feedback: 'Too vague—executives want concrete QA rules, not model optimism.',
              customerReaction: 'Maybe, but what stops embarrassing robotic copy from going live?',
            },
            {
              label: 'Drop AI completely and stay at 30 hours/week',
              quality: 'weak',
              responsePreview: 'Understood, we’ll do 100% manual writing again.',
              feedback: 'Safe short-term, yet leaves your small team burned out and unable to test fast.',
              customerReaction: 'Okay, though I still worry we’ll miss launch deadlines.',
            },
          ],
        },
      ],
      debriefPoints: [
        'AI adoption wins trust when framed around speed + human quality control, never replacing taste or brand standards.',
      ],
    },
    assignment: {
      id: 'dm-as-8',
      title: 'AI-Powered Campaign Playbook & Prompt Library',
      deliverableType: 'AI Workflow Kit',
      estimatedTime: '45 min',
      brief: 'Create a reusable prompt library containing 4 structured R-C-T-C-F prompts (Research, Ad Hooks, Email Nurture, Analytics Summary) plus a 5-point Human QA Checklist.',
      requirements: [
        '4 structured prompts specifying Role, Context, Task, Constraints, and Format.',
        'Include banned cliché words and brand voice rules.',
        'A 5-item Human-in-the-Loop QA Checklist covering accuracy, tone, compliance, privacy, and CTA clarity.',
      ],
      rubric: [
        'Prompts are immediately copy-pasteable with zero vagueness.',
        'Clear privacy & hallucination safeguards included.',
        'Covers multiple stages of the marketing funnel.',
      ],
      template: `# AI Campaign Playbook & Prompt Library\n\n## Prompt 1: Audience & Pain Point Research\n- ROLE:\n- CONTEXT:\n- TASK:\n- CONSTRAINTS:\n- FORMAT:\n\n## Prompt 2: Paid Ad Hooks & Landing H1\n...\n\n## Prompt 3: 3-Email Welcome Sequence\n...\n\n## Prompt 4: Monthly Analytics Executive Summary\n...\n\n## 5-Point Human QA Checklist\n- [ ] Facts & numbers verified against primary sources\n- [ ] Brand voice sounds human (no banned clichés)\n- [ ] No customer PII pasted into public tools\n- [ ] Offer & CTA match destination landing page\n- [ ] Legal/compliance claims double-checked\n`,
      portfolioTip: 'Recruiters increasingly test practical AI fluency—this playbook is one of the highest-impact portfolio artifacts you can share on LinkedIn.',
    },
  },
];
