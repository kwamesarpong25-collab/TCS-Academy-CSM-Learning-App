import { WeekModule } from '../types/course';

export const weeksPart2: WeekModule[] = [
  {
    week: 7,
    title: 'Sales & CS Alignment',
    shortTitle: 'Sales & CS Alignment',
    subtitle: 'Building the Sales Relationship, Navigating Collisions, Storytelling & Role Play',
    track: 'Growth',
    icon: 'handshake',
    accentColor: 'border-t-emerald-500',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-600',
    accentHex: '#059669',
    primaryCompany: 'Camunda',
    lessons: [
      {
        id: 'w7-l1',
        title: 'Where Sales & CS Collide (And How to Win Together)',
        readTime: '11 min',
        summary: 'Eliminate turf wars over commission, over-promising, and renewal ownership with crystal-clear rules of engagement between AEs, SEs, and CSMs.',
        sections: [
          {
            heading: 'Why Friction Is Structural — Not Personal',
            paragraphs: [
              'Account Executives are incentivized by short-term bookings before quarter close. CSMs are incentivized by long-term adoption, trust, and Net Revenue Retention. Without clear Rules of Engagement (RoE), those incentives inevitably clash during quarter-end closing sprints, renewal negotiations, and custom feature promises.'
            ],
            table: {
              headers: ['Collision Point', 'Symptom', 'Agreed Rule of Engagement'],
              rows: [
                ['Bad-Fit Deals', 'AE closes an account lacking basic API readiness', 'CSM joins final pre-sale technical feasibility call on Tier-1 deals'],
                ['Surprise Discounts', 'AE promises 25% discount verbally for early signature', 'All commercial concessions routed through deal desk with CSM impact review'],
                ['Who Leads Expansion?', 'Both AE and CSM pitch the VP separately', 'CSM discovers & qualifies the EQL; AE structures quote & negotiates paper'],
                ['Renewal Hostility', 'AE ghosts post-sale until T-10', 'Monthly joint Account Sync starting at T-120 for strategic renewals']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Treat your AE as your #1 internal stakeholder — grab a 20-minute monthly account review before quarter-end chaos hits.',
          'Document Rules of Engagement for expansion handoffs before a big deal appears.'
        ],
        terms: [
          {
            term: 'EQL (Expansion Qualified Lead)',
            definition: 'A validated expansion signal discovered by CS (e.g., new department interest or 90% quota utilization) handed to Sales with buyer context and technical scope.',
            example: 'Passing an EQL to an AE when a second engineering squad asks to adopt Camunda orchestration.'
          },
          {
            term: 'Rules of Engagement (RoE)',
            definition: 'Written internal operating agreements clarifying which team owns outreach, pricing, negotiation, and escalation at each account stage.',
            example: 'RoE ensures customers never receive two conflicting emails from Sales and CS on the same morning.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Bring AEs to Wins',
            kind: 'field-tip',
            body: 'Tag your AE whenever a customer celebrates a launch or sends praise. AEs who feel trusted share discovery insights far earlier on future deals.'
          }
        ]
      },
      {
        id: 'w7-l2',
        title: 'Building a High-Trust Partnership With Account Executives',
        readTime: '10 min',
        summary: 'Become the CSM every top AE fights to pair with — by feeding clean expansion intelligence, joining strategic discovery, and backing them with customer proof.',
        sections: [
          {
            heading: 'How to Make Yourself Indispensable to Sales',
            paragraphs: [
              'Sales leaders cherish CSMs who protect their commission clawbacks (churn) AND bring warm expansion pipeline. Never wait for Sales to invite you — share a concise quarterly snapshot listing your 3 healthiest accounts ready for expansion or reference calls.'
            ],
            bullets: [
              'Feed Referenceable Proof: Recruit happy technical champions willing to take a 15-minute peer prospect call.',
              'Flag Technical Constraints Privately: Critique a deal risk in Slack DM with solutions — never contradict your AE live in front of a prospect.',
              'Run Joint Pre-Close Kickoffs: Spend 15 minutes outlining realistic onboarding dates before the ink dries.'
            ]
          }
        ],
        keyTakeaways: [
          'Disagree internally in private; always present one unified team in front of the buyer.',
          'Recruiting one great referenceable customer makes you an instant hero across the entire Sales floor.'
        ],
        terms: [
          {
            term: 'Clawback',
            definition: 'A commission penalty requiring a Sales rep to repay bonus earned if a bad-fit customer churns early (often inside 6–12 months).',
            example: 'Aligning with AEs on realistic onboarding expectations directly protects both their clawback and your GRR.'
          },
          {
            term: 'Mutual Reference',
            definition: 'An existing customer champion willing to vouch for your product and CS support during a live prospect evaluation.',
            example: 'Pairing a Camunda banking architect with a prospective European fintech CTO.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Never Pitch Cold Features',
            kind: 'warning',
            body: 'Nothing frustrates an AE more than an unqualified EQL ("they mentioned maybe looking at analytics next year"). Validate budget owner, pain, and timeline first.'
          }
        ]
      },
      {
        id: 'w7-l3',
        title: 'Executive Storytelling for Technical & Business Buyers',
        readTime: '11 min',
        summary: 'Replace feature checklists with crisp Problem → Stakes → Transformation → Proof stories that move CTOs, CFOs, and VPs to act.',
        sections: [
          {
            heading: 'The 4-Beat CS Storytelling Arc',
            paragraphs: [
              'Engineers tolerate architecture diagrams; executives remember stories with clear stakes and numbers. Whether summarizing a launch win inside a QBR or defending an enterprise expansion proposal, structure every story across four crisp beats.'
            ],
            steps: [
              { title: '1. Before (Friction & Risk)', detail: 'Describe the painful manual state in the customer’s exact words ("14 hours/week reconciling failed microservice retries").' },
              { title: '2. Stakes (Cost of Inaction)', detail: 'Quantify what broke if nothing changed ("delayed wire settlements risking €50k/day SLA penalties").' },
              { title: '3. Shift (Technical Action Taken)', detail: 'Highlight the pivotal workflow deployed — in plain language ("automated BPMN exception routing with dead-letter queues").' },
              { title: '4. Proof (Measured Result)', detail: 'Close with one undeniable number ("failed retries dropped 94%; SLA breaches hit zero across Q3").' }
            ]
          }
        ],
        keyTakeaways: [
          'Lead with business stakes before explaining the technical architecture.',
          'Reuse verified customer stories internally to win executive sponsorship and externally in interviews.'
        ],
        terms: [
          {
            term: 'Cost of Inaction',
            definition: 'The quantified dollar, time, or compliance loss a customer absorbs every quarter they postpone solving a problem.',
            example: 'Delaying workflow automation costs $18k/month in manual ops overtime.'
          },
          {
            term: 'STAR Method',
            definition: 'Situation, Task, Action, Result — the storytelling structure mirrored in top CS behavioral interviews.',
            example: 'Keeping portfolio case studies in STAR format prepares you simultaneously for QBRs and hiring loops.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Storytelling in Interviews',
            kind: 'jd-insight',
            body: 'Interviewers score executive storytelling heavily during panel presentations. Practice cutting every story down to 90 seconds flat.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w7',
      company: 'Camunda',
      roleTitle: 'Enterprise Technical CSM (Process Orchestration)',
      title: 'Handling an Over-Promised Real-Time Kafka Migration Right Before Close',
      difficulty: 'Advanced',
      businessModel: 'Enterprise BPMN workflow & process orchestration platform (Camunda 8 self-managed Kubernetes & SaaS) replacing brittle microservices glue code in banking, insurance, and telecom.',
      scenario: [
        'A European payment processor is days away from signing a $210,000 Camunda 8 expansion. To accelerate the quarter-end signature, the Account Executive privately drafted an email promising "our CS team will rewrite your 14 legacy Java delegates onto Zeebe/Kafka connectors inside 30 days at zero extra cost."',
        'During the pre-close handover review, you immediately spot the flaw: rewriting 14 legacy delegates requires ~240 hours of senior engineering work (normally a paid Professional Services engagement), and your customer expects full go-live inside 30 days.'
      ],
      metrics: [
        { label: 'Expansion ARR', value: '$210,000', note: '2-year enterprise deal' },
        { label: 'Legacy Delegates', value: '14 services', note: 'Custom Java / Kafka logic' },
        { label: 'Real Eng Effort', value: '~240 hrs', note: 'Out-of-scope PS work' },
        { label: 'Quarter Close', value: '6 Days', note: 'High internal pressure' }
      ],
      stakeholders: [
        { name: 'Liam Murphy', role: 'Enterprise AE', priority: 'Close the $210k booking before Friday quarter-end', sentiment: 'Urgent / Defensive' },
        { name: 'Anja Richter', role: 'Chief Architect (Customer)', priority: 'Zero migration downtime across payment rails', sentiment: 'Expectant' },
        { name: 'VP of CS & PS', role: 'Internal Leadership', priority: 'Protect CS bandwidth & prevent guaranteed Day-30 failure', sentiment: 'Firm' }
      ],
      jdSkillsTested: [
        'Resolving Sales vs. CS over-promise collisions calmly',
        'Pre-sale technical scoping literacy',
        'Structuring realistic PS vs. CS boundaries',
        'Unified customer storytelling to reset expectations smoothly'
      ],
      questions: [
        'How do you approach Liam privately BEFORE escalating to leadership or emailing the customer?',
        'What creative commercial option rescues the Friday close without burying CS in 240 hours of custom Java rewrites?',
        'Draft the unified talking track you and Liam use with Anja to reset expectations cleanly.'
      ],
      idealApproach: [
        'Pull Liam into a 15-minute private call framed around protecting HIS deal and avoiding a Day-30 churn/clawback disaster.',
        'Offer a clean commercial compromise: bundle a fixed-fee Partner/PS Kickstart package (crediting migration hours for the first 2 reference connectors so the customer learns the pattern) rather than open-ended free rewriting.',
        'Tell Anja a transparent architecture story: teaching their own engineers to migrate delegates 3–14 guarantees long-term maintainability and cuts operational risk.'
      ]
    },
    rolePlay: {
      id: 'rp-w7',
      title: 'Private Slack Call With the Panicked AE',
      company: 'Camunda',
      persona: 'Liam Murphy, Enterprise Account Executive',
      objective: 'Hold firm on technical scope without alienating your AE, and align on a realistic pre-close reset before Friday.',
      brief: 'Six days before quarter close. You spotted Liam’s written promise to rewrite all 14 legacy Java delegates for free in 30 days. He hops on a quick internal huddle sounding stressed.',
      steps: [
        {
          id: 'rp7-s1',
          speaker: 'Liam Murphy',
          role: 'Enterprise AE',
          message: 'Come on, don’t blow up my $210k quarter over wording! I wrote "CS helps migrate" so Anja signs Friday. You guys can figure out the 14 Java connectors next month, right?',
          contextHint: 'Keep the tone allied (you want him to win!) while surfacing the hard math (~240 hrs) and clawback risk honestly.',
          choices: [
            {
              label: 'Threaten to report him to the VP of Sales',
              quality: 'weak',
              responsePreview: 'That violates CS policy. I’m emailing both VPs right now to pause the order form until you retract it.',
              feedback: 'Jumping straight to nuclear escalation poisons the AE relationship permanently before exploring a collaborative fix.',
              customerReaction: 'Great, now every deal I close I’ll just hide from CS until after kickoff.'
            },
            {
              label: 'Align on winning the deal + propose 2-connector enablement pack',
              quality: 'strong',
              responsePreview: 'I want this $210k closed Friday just as much as you do — which is why we can’t risk blowing up Day 30 and risking your clawback. Rewriting 14 custom Java delegates is ~240 engineering hours we literally don’t have. What if we pair CS architecture guidance with migrating 2 reference Kafka connectors alongside Anja’s team so they own the repeatable pattern — plus quote optional PS hours for the rest?',
              feedback: 'Textbook Sales-CS partnership: protects the deal, defends CS bandwidth, and frames boundaries around shared customer success.',
              customerReaction: 'Okay... 240 hours is way bigger than I realized. Think Anja goes for migrating the first 2 patterns jointly?'
            },
            {
              label: 'Agree quietly to avoid awkwardness',
              quality: 'weak',
              responsePreview: 'Fine, send it through for Friday and I’ll figure out a few extra nights to tackle the first wave of delegates.',
              feedback: 'Accepting impossible scope quietly guarantees burnout, angry engineers, and a blown payment-rail migration.',
              customerReaction: 'You’re a lifesaver — I’ll tell her all 14 ship live by Day 30.'
            }
          ]
        },
        {
          id: 'rp7-s2',
          speaker: 'Liam Murphy',
          role: 'Enterprise AE',
          message: 'Alright, I’m back in. How do we explain that pivot to Anja on Thursday’s call without sounding like we’re walking back a promise?',
          contextHint: 'Frame the shift as empowering her internal engineering team and lowering long-term maintenance risk — not withholding vendor labor.',
          choices: [
            {
              label: 'Frame as pattern transfer + ownership protection',
              quality: 'strong',
              responsePreview: 'We tell Anja directly: "To make sure your engineers aren’t stuck maintaining black-box code written by outsiders, we’re refining the kickoff into a joint 2-connector blueprint sprint — we pair-build your two trickiest Kafka delegates together in 30 days, and hand over tested templates plus CI pipelines for connectors 3–14, with optional PS capacity if you want extra speed."',
              feedback: 'Chief Architects strongly prefer owning maintainable blueprints over opaque vendor rewrites. Zero defensiveness, high executive trust.',
              customerReaction: 'Honestly, Anja will respect that way more than a rushed handoff. Let’s send the addendum draft before noon.'
            },
            {
              label: 'Blame legal & finance for cutting free hours',
              quality: 'weak',
              responsePreview: 'We can tell her our Finance VP denied the free migration scope after reviewing margin.',
              feedback: 'Internal politics sound small to enterprise CTOs and Architects.',
              customerReaction: 'She’ll immediately wonder why she should pay $210k if Finance is already nickel-and-diming.'
            }
          ]
        }
      ],
      debriefPoints: [
        'Solve Sales-CS collisions 1:1 privately first before escalating to VPs.',
        'Translate technical scope ("~240 engineering hours") into commercial risk ("Day-30 failure & clawback").',
        'Sell pattern transfer and customer maintainability over unsustainable vendor heroics.'
      ]
    },
    assignment: {
      id: 'assign-w7',
      title: 'Sales-to-CS Rules of Engagement & EQL Handoff Brief',
      deliverableType: 'Portfolio Playbook + Story Script',
      estimatedTime: '60 min',
      brief: 'Create a 1-page Rules of Engagement agreement between Sales and CS, plus a 4-beat executive transformation story ready for a QBR or interview panel.',
      requirements: [
        'Define clear ownership across Deal Qualification, Pre-Close Scoping, Onboarding, EQLs, and Renewal Negotiation.',
        'Include an explicit escalation path for scope mismatches discovered pre-close.',
        'Write one quantified 90-second STAR / 4-Beat customer story (Before → Stakes → Shift → Proof).'
      ],
      rubric: [
        'Practical, low-friction RoE both AEs and CSMs would actually sign',
        'Story contains quantified before/after metrics and zero fluff',
        'Addresses technical scoping early before signature'
      ],
      template: `# Sales × CS Rules of Engagement & Executive Story

## 1. Lifecycle Ownership Matrix
- Deal Qualification & Pricing: AE (Lead) / CSM (Consulted on Tier-1 tech risk)
- Pre-Close Technical Scoping: SE + TCS sign-off for custom integrations
- Onboarding & First Value: CSM (Accountable)
- Expansion Discovery (EQL): CSM qualifies pain & buyer → AE structures paper
- Renewal T-120 to T-0: Joint monthly sync (CSM leads value, AE leads commercial paper)

## 2. 4-Beat Executive Story (STAR)
- Before: ...
- Stakes: ...
- Shift: ...
- Proof: ...`,
      portfolioTip: 'Include this RoE directly inside interview presentations for Senior CSM or Head of CS roles — hiring managers love cross-functional maturity.'
    }
  },
  {
    week: 8,
    title: 'Executive Thinking & CS Strategy',
    shortTitle: 'Executive Thinking & CS Strategy',
    subtitle: 'Thinking Like a Leader, Board Communication & Becoming a Top Performer',
    track: 'Strategy',
    icon: 'crown',
    accentColor: 'border-t-violet-500',
    iconBg: 'bg-violet-50',
    iconText: 'text-violet-600',
    accentHex: '#7c3aed',
    primaryCompany: 'PostHog',
    lessons: [
      {
        id: 'w8-l1',
        title: 'Thinking Like a SaaS Executive (Not a Ticket Queue)',
        readTime: '11 min',
        summary: 'Translate day-to-day customer friction into gross margin, cash efficiency, payback period, and strategic product bets.',
        sections: [
          {
            heading: 'What Executives Actually Optimize',
            paragraphs: [
              'When presenting to a CEO, CFO, or VP of Product, anecdotal pleas ("our biggest customer really wants dark mode export") carry little weight. Executives allocate scarce engineering and headcount strictly around revenue protection, margin efficiency, and compounding net retention.'
            ],
            bullets: [
              'Frame Product Feedback as ARR Weighted: "4 accounts representing $480k ARR renewing in Q3 require SAML group sync to pass SOC 2."',
              'Understand Cost-to-Serve: A $12k customer consuming 10 hrs/week of senior engineering time destroys company gross margin.',
              'Bring Hypotheses + Tradeoffs: Never dump an open-ended problem on a VP without 2–3 evaluated options and a recommendation.'
            ]
          }
        ],
        keyTakeaways: [
          'Always attach ARR at risk, renewal timing, and segment frequency when escalating product requests.',
          'Think about Cost-to-Serve — high-touch labor must map to sustainable ARR tiers.'
        ],
        terms: [
          {
            term: 'Cost-to-Serve',
            definition: 'The total operational cost (CSM salary allocation, Support tickets, hosting/infra, PS hours) required to support a customer.',
            example: 'Automating onboarding videos dropped SMB Cost-to-Serve by 40%, unlocking profitable growth margin.'
          },
          {
            term: 'Gross Margin',
            definition: 'Percentage of revenue remaining after deducting direct delivery costs (hosting, third-party APIs, Support/CS delivery). Top SaaS targets 75–85%.',
            example: 'Excessive manual custom onboarding erodes SaaS gross margin toward consulting levels.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Voice of the Customer',
            kind: 'jd-insight',
            body: 'Product-led teams like PostHog expect CSMs to synthesize customer tickets into crisp GitHub issues backed by usage frequency and revenue impact.'
          }
        ]
      },
      {
        id: 'w8-l2',
        title: 'How CS Leaders Communicate Metrics to the Board',
        readTime: '12 min',
        summary: 'Learn the exact board-slide structure investors scrutinize: NRR/GRR cohorts, logo vs. dollar retention, renewal pipeline coverage, and churn drivers.',
        sections: [
          {
            heading: 'Inside a Board-Ready CS Narrative',
            paragraphs: [
              'Board members care deeply about whether revenue is compounding or leaking from a "leaky bucket." Presenting one blurry "Average Health Score = 78" slide invites sharp scrutiny. Build the board story around four crisp metrics: GRR (floor), NRR (growth engine), Cohort Retention Curves, and Churn Root-Cause Actions.'
            ],
            table: {
              headers: ['Board Question', 'Metric Shown', 'Strong SaaS Benchmark'],
              rows: [
                ['Are existing customers staying?', 'Gross Revenue Retention (GRR)', '90–95%+ (Enterprise), 85%+ (Mid-Market)'],
                ['Does our base compound organically?', 'Net Revenue Retention (NRR)', '110–125%+ (Top Quartile Enterprise)'],
                ['Are newer onboarding cohorts healthier?', 'Month-6 / Month-12 Cohort Curve', 'Upward flattening curve each quarter'],
                ['Why did dollars leave?', 'Weighted Churn Reason Pareto', 'Top 2 causes paired with engineering owners']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Never hide falling GRR behind booming NRR expansion — boards always split them apart.',
          'Always pair red metrics with the root cause, named owner, and target recovery date.'
        ],
        terms: [
          {
            term: 'Cohort Analysis',
            definition: 'Grouping customers by the quarter or month they signed to compare how retention and expansion evolve over time.',
            example: 'Comparing Q1 2025 vs. Q1 2026 onboarding cohorts proves whether your new checklist actually improved Day-90 retention.'
          },
          {
            term: 'Leaky Bucket',
            definition: 'A growth trap where high churn cancels out new sales bookings, stalling net ARR growth despite heavy marketing spend.',
            example: 'Fixing 3% monthly SMB churn often boosts ARR faster than doubling outbound SDR headcount.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: The 3-Slide Rule',
            kind: 'field-tip',
            body: 'If you ever summarize CS health for executives: Slide 1 = The Scoreboard (GRR/NRR/Forecast), Slide 2 = What Changed & Why, Slide 3 = Top 3 Bets & Asks.'
          }
        ]
      },
      {
        id: 'w8-l3',
        title: 'Doubling Down on Customer Success: Building a Scaled CS Org',
        readTime: '10 min',
        summary: 'Understand how CS teams evolve from Startup Generalist (#1 CSM) to specialized Onboarding, TAM, Renewals, and CS Ops pillars.',
        sections: [
          {
            heading: 'When & How to Specialize CS Functions',
            paragraphs: [
              'At $2M ARR, one versatile CSM handles onboarding, tickets, QBRs, and renewals. By $25M+ ARR, forcing one person to excel at deep Kubernetes troubleshooting, aggressive procurement negotiation, AND onboarding clinics creates burnout and missed targets.'
            ],
            steps: [
              { title: 'Stage 1 ($1M–$5M ARR): Generalists', detail: 'Full-lifecycle CSMs close feedback loops directly with Founders and Product Engineers.' },
              { title: 'Stage 2 ($5M–$20M ARR): Split Onboarding', detail: 'Dedicated Implementation Specialists shorten TTFV so CSMs protect existing retention.' },
              { title: 'Stage 3 ($20M+ ARR): Add CS Ops, TAM & Renewals', detail: 'CS Ops owns health telemetry & tooling; TAMs own technical architecture; Renewal Managers focus on commercial paper.' }
            ]
          }
        ],
        keyTakeaways: [
          'Knowing which stage a company sits in helps you tailor interview answers — early startups prize versatile builders; enterprises prize disciplined specialization.'
        ],
        terms: [
          {
            term: 'CS Ops',
            definition: 'Customer Success Operations — the analytical/systems role maintaining CRM workflows, health scores, renewal pipelines, and CS platform automations.',
            example: 'A fantastic next career move for technically minded CSMs who love SQL, HubSpot, and Gainsight workflows.'
          },
          {
            term: 'Segmentation',
            definition: 'Grouping customers by ARR, industry, or technical complexity to match appropriate CS ratios and playbooks.',
            example: '1:10 Strategic, 1:30 Mid-Market, 1:150+ Pooled Tech-Touch.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Match the Role to Stage',
            kind: 'playbook',
            body: 'If applying to a 40-person Series A startup, emphasize scrappy documentation and wearing multiple hats. If applying to HubSpot, emphasize repeatable playbooks and forecast accuracy.'
          }
        ]
      },
      {
        id: 'w8-l4',
        title: 'Synthesizing Voice of Customer (VoC) Into Product Roadmaps',
        readTime: '10 min',
        summary: 'Turn scattered Slack complaints into structured, ARR-weighted product briefs that engineering teams actually prioritize.',
        sections: [
          {
            heading: 'Why Engineering Ignores Raw Feature Requests',
            paragraphs: [
              'Dropping "Customer asks for a toggle button" into a Product Slack channel gets ignored because engineers build around user outcomes, not prescriptive UI wishes. Summarize the underlying workflow pain, how many accounts hit it, workaround friction, and total ARR affected.'
            ],
            codeBlock: {
              label: 'Template: ARR-Weighted VoC Product Brief',
              language: 'text',
              content: `Problem: Enterprise SSO admins cannot map IdP security groups to granular workspace roles.
Accounts Impacted: 6 Mid-Market/Enterprise accounts ($540,000 total ARR; 2 renewing in Q3).
Current Workaround: Manual CSV role updates every Friday (~2 hrs/week per admin).
Risk if Unaddressed: Failed SOC 2 access reviews delaying expansion.
Proposed Outcome: Automatic SCIM/SAML group-to-role sync.`
            }
          }
        ],
        keyTakeaways: [
          'Bring Product the user problem and ARR impact — never dictate their UI solution.',
          'Quantify workarounds in hours wasted or compliance risk triggered.'
        ],
        terms: [
          {
            term: 'Voice of the Customer (VoC)',
            definition: 'Structured aggregation of customer pain points, feature requests, and workflow blockers routed from CS/Support into Product and Executive teams.',
            example: 'A monthly Product Council memo summarizing the top 3 ARR-weighted blockers.'
          },
          {
            term: 'SCIM',
            definition: 'System for Cross-domain Identity Management — an open standard automating employee user provisioning and de-provisioning from Okta/Entra ID.',
            example: 'When an employee quits, SCIM automatically revokes their SaaS seat in seconds.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Close the Loop',
            kind: 'field-tip',
            body: 'Whenever Product ships a feature requested by a customer 6 months earlier, send a personal note linking the changelog. Nothing creates advocates faster.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w8',
      company: 'PostHog',
      roleTitle: 'Senior CS Lead / Strategic CS Manager',
      title: 'Building a Quarterly Board CS Memo Amid Rising Self-Serve Churn & Strong Enterprise Expansion',
      difficulty: 'Executive',
      businessModel: 'Usage-based, open-core Product OS serving tens of thousands of startups plus fast-growing $50k–$250k+ enterprise contracts.',
      scenario: [
        'PostHog’s overall Net Revenue Retention looks stellar at 121%, powered by mid-market teams rapidly adding Session Replay, Feature Flags, and Data Warehouse queries.',
        'However, beneath the headline number, GRR slipped from 91% down to 85% over two quarters. Post-mortem telemetry reveals that small teams ($15k–$25k ARR) frequently churn after unexpected event-volume billing spikes and poor initial autocapture filtering. The CEO asks you for a 1-page Board Memo explaining what is really happening and proposing 2 high-leverage engineering/CS bets.'
      ],
      metrics: [
        { label: 'Headline NRR', value: '121%', note: 'Strong multi-product upsell' },
        { label: 'Overall GRR', value: '85%', note: 'Down from 91% (-600 bps)' },
        { label: 'Small-Team Churn', value: '$420k ARR', note: '62% linked to billing shock' },
        { label: 'Expansion Engine', value: '+$1.3M ARR', note: 'Session Replay + Warehouse' }
      ],
      stakeholders: [
        { name: 'CEO / Board', role: 'Executive Oversight', priority: 'Preserve durable GRR foundation while keeping NRR >120%', sentiment: 'Analytical' },
        { name: 'VP of Product', role: 'Product Leadership', priority: 'Avoid distracting core eng from flagship features without hard ROI math', sentiment: 'Selective' },
        { name: 'Support / CS Team', role: 'Post-Sale Delivery', priority: 'Cut repetitive invoice-refund tickets eating 30% of weekly hours', sentiment: 'Overworked' }
      ],
      jdSkillsTested: [
        'Separating NRR expansion from GRR leakage',
        'Translating support tickets into ARR-weighted product bets',
        'Board-level concise memo writing',
        'Balancing product guardrails vs. high-touch CS labor'
      ],
      questions: [
        'Why would presenting only "121% NRR" to the Board mislead leadership and hide a compounding threat?',
        'Propose one zero-headcount Product guardrail and one CS lifecycle intervention to stop billing-shock churn.',
        'Estimate the payback impact if GRR rebounds from 85% back to 90%.'
      ],
      idealApproach: [
        'Decompose NRR clearly: show that strong expansion is masking a 6-point GRR leak concentrated in one fixable cohort (autocapture noise → billing shock).',
        'Product bet: ship automated default billing-cap alerts + a staging-URL filter wizard inside Day-1 onboarding so devs never accidentally bill localhost/staging events.',
        'CS bet: automate a Day-10 "Event Hygiene Check" email triggered whenever an account’s 7-day projection exceeds 115% of their committed tier.'
      ]
    },
    assignment: {
      id: 'assign-w8',
      title: '1-Page Board CS Health Memo & VoC Product Brief',
      deliverableType: 'Portfolio Executive Memo',
      estimatedTime: '60 min',
      brief: 'Write a crisp, Amazon-style 1-page Board Memo analyzing PostHog’s 121% NRR vs. 85% GRR divergence, accompanied by one ARR-weighted VoC Product Brief.',
      requirements: [
        'Separate GRR, NRR, and churn root causes clearly.',
        'Present exactly 2 strategic bets (1 Product guardrail + 1 CS process) with named owners and 90-day target metrics.',
        'Keep the memo strictly scannable under 550 words — executive rigor over fluff.'
      ],
      rubric: [
        'Honest separation of GRR floor vs. NRR upside',
        'Connects technical root cause (staging noise/autocapture) to commercial loss',
        'Defines clear target KPIs for 90-day validation',
        'Zero buzzword filler'
      ],
      template: `# Quarterly CS Board Memo — Retention & Billing Hygiene

## Executive Summary
Headline NRR remains strong at 121%, driven by multi-product adoption. However, GRR dipped from 91% to 85% (-6 pts), driven primarily by $420k in small-team churn triggered by unexpected event-volume spikes.

## Root Cause Diagnosis
- 62% of churned SMB accounts ingested unintended staging/autocapture events during Month 1
- Invoice shock eroded champion trust & consumed 30% of Support queue capacity

## Top 2 Bets (Next 90 Days)
1. **Product Guardrail:** Default staging-filter prompt + hard-spend Slack alert at 75% / 90% quota (Owner: Product Growth Eng · Target: cut spike refunds by 50%)
2. **CS Early Warning:** Automated Day-10 projection check email + 2-min hygiene Loom (Owner: CS Ops · Target: recover GRR to 90%)

## VoC Product Brief
...`,
      portfolioTip: 'Executive memos prove you can think at Director/VP altitude — an instant differentiator for Senior CSM loops.'
    }
  },
  {
    week: 9,
    title: 'Metrics, KPIs & Career Pathing',
    shortTitle: 'Metrics, KPIs & Career Pathing',
    subtitle: 'CS Metrics Mastery, KPIs, Career Trajectories & CS Career Perspectives',
    track: 'Strategy',
    icon: 'chart',
    accentColor: 'border-t-violet-500',
    iconBg: 'bg-violet-50',
    iconText: 'text-violet-600',
    accentHex: '#7c3aed',
    primaryCompany: 'HubSpot',
    lessons: [
      {
        id: 'w9-l1',
        title: 'Mastering GRR, NRR, Churn & LTV:CAC Math',
        readTime: '14 min',
        summary: 'Compute every core SaaS retention and unit-economics formula confidently under interview pressure — and know what good looks like across segments.',
        sections: [
          {
            heading: 'The Core SaaS Formulas Every CSM Must Know Cold',
            paragraphs: [
              'If a hiring manager asks "Walk me through the difference between GRR and NRR using a $1M cohort," hesitating is an instant reject. Memorize both formulas and practice explaining them out loud with clean numbers.'
            ],
            table: {
              headers: ['Metric', 'Formula', 'Max Possible', 'Healthy SaaS Range'],
              rows: [
                ['GRR (Gross Revenue Retention)', '(Start ARR - Churn - Contraction) ÷ Start ARR', '100%', '88–95% (Ent), 82–88% (MM)'],
                ['NRR (Net Revenue Retention)', '(Start ARR - Churn - Contraction + Expansion) ÷ Start ARR', 'Unlimited', '110–130%+ (Top Quartile)'],
                ['Logo Churn Rate', 'Lost Customers ÷ Starting Customers', '100%', '<5–8% Annual (Ent)'],
                ['LTV:CAC Ratio', 'Customer Lifetime Value ÷ Acquisition Cost', '—', '3:1 to 5:1'],
                ['CAC Payback', 'CAC ÷ (ARPU × Gross Margin %)', '—', '12–18 Months']
              ]
            }
          }
        ],
        keyTakeaways: [
          'GRR can NEVER exceed 100% — it measures pure leaky-bucket durability without expansion.',
          'Use the interactive SaaS Metrics Lab below to plug in real numbers and test GRR vs. NRR sensitivity.'
        ],
        terms: [
          {
            term: 'NRR (Net Revenue Retention)',
            definition: 'Percentage of recurring revenue retained from an existing cohort over a period, including churn, contractions, AND expansions.',
            example: '$1M start - $80k churn - $20k downsell + $260k expansion = $1.16M → 116% NRR.',
            formula: 'NRR = (Start − Churn − Contraction + Expansion) ÷ Start × 100'
          },
          {
            term: 'GRR (Gross Revenue Retention)',
            definition: 'Percentage of starting recurring revenue retained excluding any expansion upside. Reveals true durability.',
            example: '$1M start - $80k churn - $20k downsell = $900k → 90% GRR.',
            formula: 'GRR = (Start − Churn − Contraction) ÷ Start × 100'
          },
          {
            term: 'Quick Ratio',
            definition: 'Ratio of New + Expansion MRR added divided by Churned + Contraction MRR lost. Measures growth efficiency.',
            example: 'Adding $40k MRR while losing $10k yields a healthy 4.0 SaaS Quick Ratio.',
            formula: 'Quick Ratio = (New + Expansion MRR) ÷ (Churned + Contraction MRR)'
          }
        ],
        sideNotes: [
          {
            title: 'Try the Interactive Lab Below',
            kind: 'playbook',
            body: 'Practice calculating GRR, NRR, LTV:CAC, and SaaS Quick Ratio live inside our interactive Retention Metrics Calculator below.'
          }
        ],
        embeddedLab: 'metrics'
      },
      {
        id: 'w9-l2',
        title: 'Operational KPIs: CSAT, NPS, CES & Time-to-Value',
        readTime: '10 min',
        summary: 'Know when survey scores genuinely reflect customer health — and why pairing sentiment KPIs with behavioral telemetry beats chasing vanity scores.',
        sections: [
          {
            heading: 'What Each Sentiment Metric Measures (and Hides)',
            paragraphs: [
              'Survey metrics capture snapshots of human feeling, never guaranteed renewal behavior. Use each metric specifically for the interaction it measures.'
            ],
            table: {
              headers: ['KPI', 'Question Asked', 'Best Used For', 'Common Blind Spot'],
              rows: [
                ['CSAT', 'How satisfied were you with this interaction?', 'Post-ticket Support & onboarding calls', 'High scores from polite users who still cancel'],
                ['NPS', '0–10 likelihood to recommend us to a peer?', 'Relationship benchmark (2x/year)', 'Low response rates skew to angry/happy extremes'],
                ['CES', 'How easy was it to complete this task?', 'Self-serve integrations & docs', 'Ignores strategic ROI value'],
                ['TTFV', 'Days from signature to first live outcome?', 'Onboarding operational health', 'Must define "first value" strictly']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Never tie CS comp purely to NPS — reps will avoid asking hard accounts for feedback.',
          'Compute NPS simply: % Promoters (9–10) minus % Detractors (0–6); Passives (7–8) count in the denominator only.'
        ],
        terms: [
          {
            term: 'NPS',
            definition: 'Net Promoter Score — ranges from -100 to +100 based on % Promoters (9–10) minus % Detractors (0–6).',
            example: '60% Promoters, 20% Passives, 20% Detractors = +40 NPS.',
            formula: 'NPS = % Promoters − % Detractors'
          },
          {
            term: 'CES (Customer Effort Score)',
            definition: 'Measures how frictionless it was for a customer to resolve a ticket, configure SSO, or integrate an API.',
            example: 'High CES scores predict lower support costs and higher self-serve adoption.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Follow Up Every Detractor in 24h',
            kind: 'field-tip',
            body: 'A Detractor score left unanswered for two weeks confirms the customer’s fear that nobody reads surveys. Call or email personally inside 24 hours.'
          }
        ]
      },
      {
        id: 'w9-l3',
        title: 'Career Pathing: Where Technical CS Can Take You',
        readTime: '11 min',
        summary: 'Map the 5 highest-compensation career trajectories stemming from Technical Customer Success — from Principal TAM to Solutions Engineering, Product, and VP of CS.',
        sections: [
          {
            heading: 'Five Proven Career Tracks After CSM',
            paragraphs: [
              'Technical Customer Success is one of the highest-optionality launchpads in B2B SaaS because it combines technical fluency, commercial negotiation, executive communication, and product empathy.'
            ],
            bullets: [
              'Track A — Individual Contributor Mastery: Senior CSM → Enterprise CSM → Principal TAM / Strategic Advisor ($160k–$240k+ OTE).',
              'Track B — Leadership: CS Team Lead → Manager → Director → VP of CS / Chief Customer Officer (CCO).',
              'Track C — Pre-Sales Engineering: Solutions Engineer (SE) / Solutions Architect (higher technical bonus leverage).',
              'Track D — Revenue & Operations: CS Ops / RevOps Lead / Account Executive (carrying full quota).',
              'Track E — Product Management: Technical PM owning integrations, developer experience, or onboarding.'
            ]
          }
        ],
        keyTakeaways: [
          'Pick 1–2 "spike skills" (SQL/APIs or enterprise commercial negotiation) early — generalists plateau faster than specialists.',
          'Track every technical project and saved renewal in your Brag Doc to move bands cleanly.'
        ],
        terms: [
          {
            term: 'OTE (On-Target Earnings)',
            definition: 'Total annual cash compensation combining guaranteed Base Salary plus Variable Bonus/Commission at 100% quota attainment.',
            example: 'An 80/20 split on $140k OTE means $112k base + $28k variable tied to GRR/NRR.'
          },
          {
            term: 'Individual Contributor (IC) Track',
            definition: 'Advancing in seniority, scope, and pay without switching into people management (e.g., Principal CSM or Staff TAM).',
            example: 'Owning a company’s top 5 global Fortune 500 accounts.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Base vs. Variable Splits',
            kind: 'jd-insight',
            body: 'Typical CS comp splits run 80/20 (retention-focused) or 70/30 (expansion quota). Always ask in interviews what % of the team hit 100% OTE last year.'
          }
        ]
      },
      {
        id: 'w9-l4',
        title: 'CS Career Perspectives: SMB vs. Mid-Market vs. Enterprise',
        readTime: '9 min',
        summary: 'Compare daily reality, deal cycles, technical depth, and burnout profile across segments so you target the exact roles that fit your strengths.',
        sections: [
          {
            heading: 'Choosing the Right Arena for Your Next Role',
            paragraphs: [
              'Moving from SMB to Enterprise isn’t automatically "better" — it swaps rapid volume and quick feedback loops for slow, political 12-month chess matches with Fortune 500 procurement and InfoSec teams.'
            ],
            table: {
              headers: ['Segment', 'Accounts / CSM', 'Skill Spike', 'Daily Pace'],
              rows: [
                ['SMB / Tech-Touch', '60–150+', 'Automation, Loom, quick coaching', 'Fast, high-volume'],
                ['Mid-Market', '25–45', 'Consultative QBRs, expansion, SQL/APIs', 'Balanced blend'],
                ['Enterprise / Strategic', '5–12', 'Multi-threading, politics, executive ROI, architecture', 'Slow, high-stakes']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Mid-Market TCS roles often offer the fastest all-around skill compounding early in your career.'
        ],
        terms: [
          {
            term: 'ACV (Annual Contract Value)',
            definition: 'Average annual recurring revenue per customer contract — used to define SMB (<$25k), Mid-Market ($25k–$100k), and Enterprise ($100k+).',
            example: 'Knowing a company’s ACV instantly tells you what CS motion they run.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Interview Reverse-Questions',
            kind: 'playbook',
            body: 'Always ask: "What is your average BoB ARR, current GRR/NRR, and top reason customers churned last quarter?" Sharp metric questions signal instant seniority.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w9',
      company: 'HubSpot',
      roleTitle: 'CS Operations & Senior CSM',
      title: 'Auditing a $2.4M Book of Business to Decide Where to Invest Next Quarter',
      difficulty: 'Intermediate',
      businessModel: 'Segmented multi-hub CRM portfolio spanning high-velocity SMB Starter/Pro accounts and strategic Enterprise teams.',
      scenario: [
        'You just inherited a $2.4M annual Book of Business (30 accounts) from a departing CSM. Before your first VP pipeline review, Finance hands you last year’s raw cohort numbers: starting ARR was $2.0M; 3 accounts churned ($220k lost); 2 accounts downsold seats ($80k contracted); and 7 healthy accounts expanded ($540k added).',
        'Meanwhile, survey dashboards show NPS dropped from +48 to +21, driven by slow onboarding tickets across 6 recently signed customers.'
      ],
      metrics: [
        { label: 'Starting Cohort ARR', value: '$2,000,000', note: 'Beginning of fiscal year' },
        { label: 'Churn + Contraction', value: '$300,000', note: '$220k lost · $80k downsell' },
        { label: 'Expansion Added', value: '$540,000', note: '7 multi-hub upgrades' },
        { label: 'Survey NPS', value: '+21', note: 'Down from +48 YoY' }
      ],
      stakeholders: [
        { name: 'VP of Customer Success', role: 'CS Leadership', priority: 'Hit 90% GRR & 115% NRR next year', sentiment: 'Accountable' },
        { name: 'CS Ops Manager', role: 'Operations & Analytics', priority: 'Clean segmentation & reliable renewal forecast', sentiment: 'Supportive' },
        { name: 'New Cohort Champions (6)', role: 'Onboarding Buyers', priority: 'Unblock onboarding faster than 45 days', sentiment: 'Impatient' }
      ],
      jdSkillsTested: [
        'Exact GRR and NRR calculation under ambiguity',
        'Diagnosing operational root cause behind NPS decline',
        'Book-of-business triage and prioritization',
        'Career & quota fluency (base/variable impact)'
      ],
      questions: [
        'Calculate the exact GRR and NRR of the $2.0M cohort. Did this book hit the VP’s 90% GRR and 115% NRR goals?',
        'Why is an NPS drop from +48 to +21 concentrated in 6 onboarding accounts an urgent leading indicator for NEXT year’s GRR?',
        'How will you segment your 30 accounts into Tier 1 (Save), Tier 2 (Grow), and Tier 3 (Automate) during your first 30 days?'
      ],
      idealApproach: [
        'Exact math: GRR = ($2.0M - $300k) / $2.0M = 85% (MISSED the 90% goal by 5 pts / $100k!). NRR = ($2.0M - $300k + $540k) / $2.0M = 112% (missed 115% goal by 3 pts).',
        'Treat the 6 slow-onboarding accounts as Tier-1 urgent triage — failed onboarding today becomes next year’s $220k+ churn wave.',
        'Build a 30-60-90 Book Takeover Plan quantifying how closing just 2 pending multi-hub expansions plus saving 1 at-risk account flips both metrics green.'
      ]
    },
    assignment: {
      id: 'assign-w9',
      title: 'Book-of-Business Diagnostic & 12-Month Career Roadmap',
      deliverableType: 'Portfolio Metrics Audit + Career Plan',
      estimatedTime: '60 min',
      brief: 'Complete the full GRR/NRR audit for the $2.0M inherited book using the interactive Metrics Calculator, then map your own 12-month Technical CS target role & skill roadmap.',
      requirements: [
        'Show step-by-step GRR, NRR, and Net New ARR calculations for the case study cohort.',
        'Segment the 30 accounts into Triage Tiers (Save / Grow / Automate) with weekly hour allocation.',
        'Write a personal 12-month CS Career Plan naming 2 target role titles, compensation band, and 3 concrete skill gaps to close.'
      ],
      rubric: [
        '100% accurate SaaS retention math',
        'Sensible time allocation across a 40-hour week',
        'Specific, honest career milestones tied to real JDs'
      ],
      template: `# Inherited Book Diagnostic & 12-Month Career Roadmap

## 1. Cohort Metrics Audit ($2.0M Starting ARR)
- GRR: ($2,000,000 - $220,000 - $80,000) / $2,000,000 = 85.0% (Target: 90% — gap: -$100k)
- NRR: ($2,000,000 - $300,000 + $540,000) / $2,000,000 = 112.0% (Target: 115% — gap: -$60k)

## 2. Weekly BoB Time Allocation (40 hrs)
- Save / Onboarding Rescue (6 accounts): 16 hrs/wk
- Grow / Expansion EQLs (7 accounts): 12 hrs/wk
- Automated / Digital Pulse (17 accounts): 6 hrs/wk
- Internal Sync, CRM & Learning: 6 hrs/wk

## 3. My 12-Month Technical CS Roadmap
- Target Role(s): ...
- Core Technical Spikes: APIs/REST, SQL, AI Workflow Automation
- Portfolio Proof Needed: 4 finished case studies + 1 health score model`,
      portfolioTip: 'Verify all numbers with the interactive Metrics Calculator lab right inside Lesson 9.1!'
    }
  },
  {
    week: 10,
    title: 'Technical Customer Success Foundations',
    shortTitle: 'Technical Customer Success Foundations',
    subtitle: 'APIs, Technical Integrations & Navigating Complex Technical Projects',
    track: 'Technical',
    icon: 'code',
    accentColor: 'border-t-cyan-500',
    iconBg: 'bg-cyan-50',
    iconText: 'text-cyan-600',
    accentHex: '#0896b2',
    primaryCompany: 'PostHog',
    lessons: [
      {
        id: 'w10-l1',
        title: 'What Is an API? REST, JSON, Auth & Status Codes Explained',
        readTime: '14 min',
        summary: 'Demystify REST APIs, HTTP methods, authentication tokens, JSON payloads, and status codes so you can debug integration blockers alongside engineers confidently.',
        sections: [
          {
            heading: 'How Two Software Platforms Actually Talk',
            paragraphs: [
              'An API (Application Programming Interface) is a structured contract allowing one app to request or send data to another over HTTPS — like a restaurant waiter carrying structured orders between your browser and a backend kitchen. Nearly every modern SaaS integration uses REST APIs returning JSON payloads.'
            ],
            table: {
              headers: ['HTTP Method', 'Purpose', 'Real CS Example'],
              rows: [
                ['GET', 'Read / retrieve records', 'Fetch candidate score from TestGorilla API'],
                ['POST', 'Create new record or trigger event', 'Send live product event into PostHog /capture/'],
                ['PATCH / PUT', 'Update existing record', 'Update HubSpot contact lifecycle stage to "Customer"'],
                ['DELETE', 'Remove record', 'Execute GDPR right-to-be-forgotten deletion']
              ]
            },
            codeBlock: {
              label: 'Sample curl Request — Debug Like a TCS',
              language: 'bash',
              content: `curl -X POST https://us.i.posthog.com/capture/ \\
  -H "Content-Type: application/json" \\
  -d '{
    "api_key": "phc_demo_project_key",
    "event": "workspace_upgraded",
    "distinct_id": "user_98412",
    "properties": {
      "plan": "enterprise",
      "mrr_usd": 4500
    }
  }'`
            }
          },
          {
            heading: 'Memorize These 6 HTTP Status Codes',
            paragraphs: [
              'When a customer says "your integration is broken," reading one HTTP status code instantly narrows the blame from hours down to 10 seconds.'
            ],
            table: {
              headers: ['Code', 'Meaning', 'First Thing to Check'],
              rows: [
                ['200 / 201', 'Success', 'Data accepted — check dashboard filters or caching lag'],
                ['400', 'Bad Request', 'Malformed JSON syntax or missing required field'],
                ['401', 'Unauthorized', 'Expired/wrong API key or missing Bearer header'],
                ['403', 'Forbidden', 'Valid key, but insufficient RBAC / OAuth scope'],
                ['429', 'Too Many Requests', 'Hit rate limit — add exponential backoff / batching'],
                ['500 / 503', 'Server Error', 'Vendor-side issue — check status page & escalate P1/P2']
              ]
            }
          }
        ],
        keyTakeaways: [
          '4xx errors almost always mean client/customer request issues (keys, scopes, payload); 5xx errors mean vendor server issues.',
          'Explore the live interactive API & Webhook Inspector right below to simulate real PostHog, HubSpot, and TestGorilla responses!'
        ],
        terms: [
          {
            term: 'REST API',
            definition: 'Representational State Transfer — the dominant web API style using standard HTTP verbs (GET/POST/PATCH/DELETE) and URL resources.',
            example: 'GET /crm/v3/objects/contacts retrieves HubSpot CRM contacts.'
          },
          {
            term: 'JSON',
            definition: 'JavaScript Object Notation — lightweight key-value text format used by APIs and webhooks to transmit structured data.',
            example: '{"email": "maya@payflow.io", "plan": "pro"}.'
          },
          {
            term: 'Rate Limit (429)',
            definition: 'A cap restricting how many API calls a client can send per second or minute to protect platform stability.',
            example: 'A nightly bulk sync hitting 500 req/sec on a 100 req/sec endpoint triggers HTTP 429.'
          },
          {
            term: 'OAuth 2.0 / Bearer Token',
            definition: 'Secure token-based authentication letting an app act on a user’s behalf with scoped permissions instead of sharing raw passwords.',
            example: 'Granting Zapier read-only HubSpot contact scope via OAuth.'
          }
        ],
        sideNotes: [
          {
            title: 'Try the Interactive Lab Below',
            kind: 'playbook',
            body: 'Scroll below to use our live API & Webhook Inspector — toggle endpoints and deliberately trigger 401, 429, and 200 responses to practice debugging.'
          }
        ],
        embeddedLab: 'api-explorer'
      },
      {
        id: 'w10-l2',
        title: 'Webhooks, Polling, SSO/SAML & Integration Architecture',
        readTime: '12 min',
        summary: 'Understand event-driven webhooks vs. batch polling, how enterprise SSO/SAML actually authenticates users, and where integrations silently break.',
        sections: [
          {
            heading: 'Webhooks vs. API Polling',
            paragraphs: [
              'Polling asks "Any updates yet?" every 5 minutes — wasting rate limits and adding lag. Webhooks invert the flow: the source platform pushes an HTTP POST payload instantly when an event fires (like a candidate finishing an assessment in TestGorilla).'
            ],
            bullets: [
              'Check Webhook Signatures (HMAC): Ensures incoming POST requests truly originate from the trusted vendor.',
              'Handle Retries & Idempotency: Networks blip; receivers must tolerate receiving the same webhook event twice without creating duplicate records.',
              'SSO / SAML 2.0 Basics: Your Identity Provider (Okta, Entra ID) issues a signed XML assertion confirming who the user is — always verify ACS URL, Entity ID, and Certificate expiry dates.'
            ]
          }
        ],
        keyTakeaways: [
          'Always verify whether an integration uses real-time webhooks or scheduled polling before promising "instant sync."',
          '90% of broken SSO setups trace back to a mismatched ACS URL, trailing slash, or rotated X.509 certificate.'
        ],
        terms: [
          {
            term: 'Webhook',
            definition: 'An automated HTTP POST push sent from one system to a listener URL the instant a specific event occurs.',
            example: 'TestGorilla fires a webhook to Greenhouse the second a candidate submits a coding test.'
          },
          {
            term: 'Idempotency',
            definition: 'A safety property guaranteeing that processing the exact same API call or webhook twice produces the same single result (no duplicate charges or contacts).',
            example: 'Checking event_id before inserting a new invoice row.'
          },
          {
            term: 'SSO / SAML 2.0',
            definition: 'Single Sign-On enterprise authentication letting staff log in through one central Identity Provider (Okta, Microsoft Entra, Google Workspace).',
            example: 'Mandatory security check before enterprise InfoSec clears production go-live.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Inspect webhook.site',
            kind: 'field-tip',
            body: 'When debugging customer webhooks, ask them to temporarily point test events to a secure inspect endpoint so you can read the raw JSON payload together in 30 seconds.'
          }
        ]
      },
      {
        id: 'w10-l3',
        title: 'Navigating Complex Technical Projects Like a Solutions Lead',
        readTime: '11 min',
        summary: 'Run staging tests, write crisp bug escalation tickets that engineers actually love, and manage parallel technical dependencies smoothly.',
        sections: [
          {
            heading: 'How to File a Bug Report Engineers Instantly Respect',
            paragraphs: [
              'Sending Engineering "Acme’s webhook is broken, pls fix ASAP" wastes two days of back-and-forth. Write a reproducible 5-part escalation packet so an engineer can diagnose the issue on the very first read.'
            ],
            codeBlock: {
              label: 'Template: Tier-2 / Engineering Escalation Packet',
              language: 'text',
              content: `Summary: Greenhouse webhook retries failing with HTTP 401 after token rotation
Account / Impact: BrightCart ($42k ARR) · Blocking Q3 hiring launch (T-18d to review)
Repro Steps:
1. Trigger test_completed event in sandbox project #8841
2. Observe outbound POST to https://api.brightcart-ats.example/hooks/tg
Expected: HTTP 200 OK with signature verification pass
Actual: HTTP 401 {"error": "invalid_hmac_signature"} (timestamp: 2026-12-30T14:22Z)
Request ID / Log: req_9fa28c7b · Attempted rotating secret once with no change`
            }
          }
        ],
        keyTakeaways: [
          'Always include Expected vs. Actual, Request ID, Timestamp, Account ARR, and exact Reproduction Steps.',
          'Never test breaking API changes straight in production — stage first with dummy rows.'
        ],
        terms: [
          {
            term: 'Staging vs. Production',
            definition: 'Staging is an isolated mirror environment used to safely test integrations and updates before affecting live customer data in Production.',
            example: 'Testing PostHog autocapture filters in Staging before updating live checkout pages.'
          },
          {
            term: 'Request ID / Trace ID',
            definition: 'A unique identifier attached to a specific API call enabling engineers to pull exact server logs in seconds.',
            example: 'Including req_9fa28c7b saves engineers 45 minutes of grep searching.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Technical Literacy Over LeetCode',
            kind: 'jd-insight',
            body: 'TCS roles rarely expect you to build distributed systems from scratch — they test whether you can inspect JSON, run curl/Postman, read status codes, and communicate cleanly between engineers and VPs.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w10',
      company: 'PostHog',
      roleTitle: 'Technical Customer Success Engineer / TAM',
      title: 'Debugging Silent Event Drops, 429 Rate Limits & Broken Identity Stitching',
      difficulty: 'Advanced',
      businessModel: 'Developer-first Product OS ingesting millions of real-time REST/SDK events per customer across web, mobile, and server backends.',
      scenario: [
        'A fast-growing SaaS customer called CloudNote reports that overnight, their conversion funnel dropped from 28% to 6% — claiming "PostHog lost 75% of our backend signup events."',
        'You pull their ingestion diagnostics and discover three clues: (1) their new Node.js cron job fires 4,000 backfilled profile calls in a 2-second burst, causing HTTP 429 spikes; (2) their frontend sends email as distinct_id while their backend sends internal UUIDs (breaking identity stitching); and (3) one EU region customer accidentally routed events to the US ingestion endpoint.'
      ],
      metrics: [
        { label: 'Account ARR', value: '$84,000', note: 'Growth + Enterprise add-on' },
        { label: 'Reported Drop', value: '28% → 6%', note: 'Conversion funnel anomaly' },
        { label: 'HTTP 429 Rate', value: '34%', note: 'Cron burst saturation' },
        { label: 'Distinct ID Mismatch', value: 'Email vs UUID', note: 'Split user profiles' }
      ],
      stakeholders: [
        { name: 'Samir Rao', role: 'VP of Product', priority: 'Restore accurate board funnel metrics before Monday', sentiment: 'Alarmed' },
        { name: 'Chloe Martin', role: 'Senior Backend Engineer', priority: 'Wants direct curl/SDK diagnosis, not marketing fluff', sentiment: 'Skeptical' }
      ],
      jdSkillsTested: [
        'Reading HTTP 429 status codes & recommending backoff/batching',
        'Understanding identity stitching (distinct_id vs alias/identify)',
        'GDPR EU vs US data residency routing checks',
        'Writing a calm technical summary for both engineers and executives'
      ],
      questions: [
        'Explain in plain English to Samir (VP of Product) why zero data was actually destroyed on PostHog’s servers.',
        'Give Chloe (Backend Eng) the exact 3 technical fixes to eliminate 429s, duplicate users, and EU routing mismatches.',
        'How do you prevent this regression next time their engineering team ships a new microservice?'
      ],
      idealApproach: [
        'Reassure Samir immediately that the funnel drop is a tracking/stitching mismatch — NOT lost revenue or server outage.',
        'For Chloe: (1) switch cron backfill to the /batch/ endpoint with exponential backoff on 429; (2) unify distinct_id on internal UUID via posthog.identify(uuid) upon login; (3) switch EU host to eu.i.posthog.com for GDPR residency.',
        'Add automated CI smoke tests validating one end-to-end identify + capture event on staging before deploys.'
      ]
    },
    assignment: {
      id: 'assign-w10',
      title: 'Technical Integration Troubleshooting Runbook & Escalation Packet',
      deliverableType: 'Portfolio Technical Runbook',
      estimatedTime: '75 min',
      brief: 'Write a crisp Technical Runbook diagnosing CloudNote’s three simultaneous API bugs, including a verified sample JSON/curl test and an executive non-technical recap.',
      requirements: [
        'Include a curl verification command and HTTP 200 vs 401 vs 429 triage matrix.',
        'Explain identity stitching (distinct_id) clearly with a before/after JSON example.',
        'Write a 5-line plain-English Slack recap tailored for the VP of Product.'
      ],
      rubric: [
        'Accurate HTTP status code diagnosis (429 batching/backoff, EU host)',
        'Clean JSON formatting with realistic properties',
        'Translates deep technical fixes cleanly for non-technical executives'
      ],
      template: `# Technical Troubleshooting Runbook: CloudNote × PostHog

## 1. Status Code Triage
- HTTP 429 (34% of cron burst): Move from single POST /capture/ to /batch/ + exponential backoff
- Region mismatch: Update EU SDK host from us.i.posthog.com → eu.i.posthog.com

## 2. Identity Stitching Fix (Before → After)
Before: Frontend sends distinct_id="maya@cloudnote.io", Backend sends distinct_id="usr_9912"
After: On login, call identify("usr_9912", { email: "maya@cloudnote.io" }) so both funnels join.

## 3. Executive Recap (VP of Product)
...`,
      portfolioTip: 'Include a real screenshot or JSON snippet from Postman/curl to prove hands-on technical comfort to hiring managers.'
    }
  },
  {
    week: 11,
    title: 'CS Tech Stack & AI Tools',
    shortTitle: 'CS Tech Stack & AI Tools',
    subtitle: 'Customer Success Platforms, CRM, Support Tools & AI-Powered CS Workflows',
    track: 'Technical',
    icon: 'wrench',
    accentColor: 'border-t-sky-500',
    iconBg: 'bg-sky-50',
    iconText: 'text-sky-600',
    accentHex: '#0284c7',
    primaryCompany: 'HubSpot',
    lessons: [
      {
        id: 'w11-l1',
        title: 'Customer Success Platforms (Gainsight, ChurnZero, Vitally)',
        readTime: '11 min',
        summary: 'Understand how dedicated CSPs unify CRM deals, billing, support tickets, and product telemetry to drive automated playbooks at scale.',
        sections: [
          {
            heading: 'What a CSP Does That Spreadsheets Never Can',
            paragraphs: [
              'A Customer Success Platform (CSP) sits above your CRM and ticketing tools as the command center for post-sale revenue. It pulls product usage events (Segment/Snowflake), contract data (Salesforce/HubSpot), support load (Zendesk), and call notes (Gong) into one unified Account 360 view.'
            ],
            table: {
              headers: ['Platform', 'Best Segment', 'Core Superpower'],
              rows: [
                ['Gainsight', 'Enterprise ($20M–$500M+ ARR)', 'Deep health modeling, complex rules engine & C-level governance'],
                ['ChurnZero', 'Mid-Market SaaS', 'Fast setup, real-time in-app walkthroughs & churn alerts'],
                ['Vitally / Planhat', 'PLG / Modern Tech', 'Sleek Notion-like workspaces, live Mutual Success Plans & API speed']
              ]
            }
          }
        ],
        keyTakeaways: [
          'A CSP is only as accurate as the data hygiene flowing into it — fix CRM fields before buying fancy automation.'
        ],
        terms: [
          {
            term: 'CSP',
            definition: 'Customer Success Platform — software aggregating usage telemetry, health scores, tickets, renewals, and automated playbooks.',
            example: 'Triggering a Slack task inside ChurnZero automatically when API usage drops >30% over 14 days.'
          },
          {
            term: 'Playbook / CTA',
            definition: 'Call-to-Action — an automated workflow spawned inside a CSP with a checklist of tasks, owners, and due dates when a trigger fires.',
            example: 'A "Champion Left" CTA automatically spawns LinkedIn lookup + exec intro email tasks.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Platform Transferability',
            kind: 'jd-insight',
            body: 'Even if a JD says "Gainsight required" and you only used HubSpot + Zapier, explain how you built the exact same health triggers and CTAs conceptually.'
          }
        ]
      },
      {
        id: 'w11-l2',
        title: 'CRM & Support Stack: HubSpot, Salesforce & Zendesk',
        readTime: '12 min',
        summary: 'Learn the core objects, reporting pipelines, and cross-tool workflows tying Sales CRMs (HubSpot/Salesforce) to Support engines (Zendesk).',
        sections: [
          {
            heading: 'Data Objects Every CSM Touches Daily',
            paragraphs: [
              'Whether your employer uses Salesforce or HubSpot, clean CRM hygiene runs on four core linked objects: Companies (Accounts), Contacts, Deals (Opportunities/Renewals), and Tickets.'
            ],
            bullets: [
              'HubSpot Strength: Unified Marketing/Sales/Service schema with minimal admin overhead and intuitive workflow automation.',
              'Salesforce Strength: Enterprise custom objects, CPQ quoting, granular territory permissions, and deep AppExchange integrations.',
              'Zendesk Strength: SLA policy timers, automated macros, omnichannel routing, and public Help Center deflection.'
            ]
          }
        ],
        keyTakeaways: [
          'Always sync Zendesk P1/P2 alerts visibly into your CRM account page so no CSM walks into a QBR blind to an open outage.'
        ],
        terms: [
          {
            term: 'Macro (Zendesk)',
            definition: 'A reusable response template + automated field update bundle (e.g., setting status to Pending, tagging "SSO", and replying with steps).',
            example: 'Cutting common API key rotation responses from 6 minutes down to 20 seconds.'
          },
          {
            term: 'CPQ',
            definition: 'Configure, Price, Quote — specialized software inside CRMs ensuring complex enterprise pricing, discounts, and multi-year ramps stay accurate.',
            example: 'Generating a clean co-termed upsell quote inside Salesforce CPQ.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Learn Custom Reports',
            kind: 'field-tip',
            body: 'Build yourself a personal Monday CRM dashboard: (1) Renewals in next 120d, (2) Open P1/P2 tickets, (3) Accounts untouched >21 days.'
          }
        ]
      },
      {
        id: 'w11-l3',
        title: 'The Modern AI Stack for CSMs (Step-by-Step Platform Guides)',
        readTime: '15 min',
        summary: 'Master practical step-by-step workflows across AI assistants (Claude/ChatGPT), call intelligence (Gong/Fathom), Zendesk AI, HubSpot Breeze, and automation.',
        sections: [
          {
            heading: '5 High-ROI AI Tools & Exact Step-by-Step Guides',
            paragraphs: [
              'Top CSMs don’t use AI to send robotic spam — they use AI to compress 90 minutes of call prep, ticket summarization, and QBR deck drafting into 12 minutes so humans spend more time advising executives.'
            ],
            steps: [
              { title: '1. Call Intelligence (Gong / Fathom / Granola)', detail: 'Step 1: Enable auto-recording + speaker labels. Step 2: Run post-call prompt extracting Decision Makers, Technical Blockers, Action Items w/ Dates, and Competitor Mentions. Step 3: Verify timestamps before pasting directly into CRM.' },
              { title: '2. Research & Strategy Copilot (Claude / ChatGPT Projects)', detail: 'Step 1: Create a dedicated "Customer Context Project" loaded with your product docs, pricing tiers, and anonymized persona notes (NEVER paste secret PII or API keys!). Step 2: Feed raw sanitized call notes to generate CFO-ready ROI briefs and difficult email drafts.' },
              { title: '3. Support Triage AI (Zendesk AI / Intercom Fin)', detail: 'Step 1: Audit top 25 recurring "how-to" tickets. Step 2: Convert verified Help Center docs into AI macros & intent tags (e.g., billing vs. webhook_401). Step 3: Route complex P1s instantly to humans while automating password/SSO FAQs.' },
              { title: '4. CRM Copilot (HubSpot Breeze / Salesforce Einstein)', detail: 'Step 1: Enable automatic email/meeting logging. Step 2: Ask Breeze/Einstein for an Account Briefing before calls ("summarize last 90 days of tickets, deal notes, and sentiment shifts"). Step 3: Double-check renewal dates against signed PDFs.' },
              { title: '5. Workflow Automation (Zapier / Make + LLM Step)', detail: 'Step 1: Trigger on new Zendesk ticket tagged "escalation". Step 2: Pass ticket text through an LLM summarize node outputting Severity + Technical Area + 2-line TL;DR. Step 3: Post directly into the internal #account-alerts Slack channel.' }
            ]
          },
          {
            heading: 'Data Privacy & Security Guardrails for AI Tools',
            paragraphs: [
              'Before pasting ANY customer transcript or CSV into an external AI tool, verify whether your company holds an Enterprise Zero-Data-Retention agreement. Strip customer passwords, API tokens, SSNs, health PHI, and confidential contract pricing whenever using personal tiers.'
            ]
          }
        ],
        keyTakeaways: [
          'Human-in-the-loop ALWAYS: treat AI output as a strong 80% first draft, never hit Send without checking facts and tone.',
          'Never paste API keys, PII, or confidential contracts into non-enterprise public LLM chats.'
        ],
        terms: [
          {
            term: 'Human-in-the-Loop',
            definition: 'A workflow where AI drafts summaries, briefs, or responses, and a human CSM reviews accuracy, nuance, and tone before publishing.',
            example: 'Letting AI summarize a 60-minute Gong call, then manually checking renewal dates and owner names.'
          },
          {
            term: 'Zero-Data-Retention (ZDR)',
            definition: 'An enterprise AI contract guarantee ensuring prompts and customer transcripts are NOT stored or used to train future public models.',
            example: 'Always verify ZDR with InfoSec before uploading enterprise customer tickets to an AI vendor.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Hallucinated ROI Numbers',
            kind: 'warning',
            body: 'LLMs occasionally invent smooth-sounding percentages ("conversion rose 31%"). Verify every single metric in your QBR draft against real dashboard exports.'
          }
        ]
      },
      {
        id: 'w11-l4',
        title: 'Prompt Engineering Library for High-Leverage CSMs',
        readTime: '11 min',
        summary: 'Save copy-ready, battle-tested prompt templates for QBR prep, risk analysis, executive recap emails, and technical ticket translation.',
        sections: [
          {
            heading: 'Anatomy of a Crisp CS Prompt',
            paragraphs: [
              'Vague prompts produce generic LinkedIn-style fluff. Always specify four ingredients: Role + Context, Raw Data, Strict Constraints (word count, tone, no filler), and Output Structure.'
            ],
            codeBlock: {
              label: 'Copyable Prompt: Executive Call Recap + Risk Scan',
              language: 'prompt',
              content: `You are an Enterprise Technical CSM. Analyze the sanitized call transcript below.
Output 4 crisp sections using plain business language (no hype, no filler):
1. Executive TL;DR (3 bullets max)
2. Confirmed Next Steps (table: Action | Single Owner | Due Date)
3. Hidden Renewal / Technical Risks (flag single-threading, InfoSec lag, or vague ownership)
4. Draft Follow-up Email (under 150 words, warm direct tone, ready to send)

[PASTE SANITIZED TRANSCRIPT HERE]`
            }
          }
        ],
        keyTakeaways: [
          'Always forbid corporate fluff ("hope this finds you well", "circle back", "synergy") right inside your system prompt.'
        ],
        terms: [
          {
            term: 'Context Window',
            definition: 'The maximum amount of text (tokens) an AI model can inspect in one request — letting modern models analyze entire quarterly ticket logs at once.',
            example: 'Pasting 90 days of anonymized ticket summaries to surface recurring onboarding friction.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Build Your Personal Prompt Repo',
            kind: 'playbook',
            body: 'Store your top 5 tested prompts in Notion so every weekly prep ritual stays repeatable and fast — recruiters love seeing practical AI fluency!'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w11',
      company: 'HubSpot',
      roleTitle: 'CS Operations & Technical Enablement Specialist',
      title: 'Automating a 6-Hour Weekly QBR Prep & Escalation Triage Workflow',
      difficulty: 'Intermediate',
      businessModel: 'Integrated CRM ecosystem where high-volume Mid-Market CSMs manage 35–50 accounts across HubSpot, Zendesk, Gong, and Slack.',
      scenario: [
        'A 12-person Mid-Market CS team spends ~6 hours per CSM every week manually jumping between HubSpot deals, Zendesk tickets, and Gong transcripts just to write Monday risk summaries and pre-call QBR briefs.',
        'Your VP of CS asks you to design a safe, GDPR/SOC 2-compliant AI-assisted CS workflow combining their existing stack (HubSpot, Zendesk, Gong, Zapier, Enterprise LLM) that reclaims 3+ hours/CSM/week WITHOUT risking hallucinated client emails or leaked PII.'
      ],
      metrics: [
        { label: 'Current Admin Drain', value: '6 hrs / CSM / wk', note: '72 team hrs/wk lost' },
        { label: 'Accounts Covered', value: '480 accounts', note: '40 per CSM' },
        { label: 'Target Time Saved', value: '50%+', note: '36+ hrs reclaimed weekly' },
        { label: 'Security Mandate', value: 'SOC 2 / ZDR', note: 'Zero PII in public models' }
      ],
      stakeholders: [
        { name: 'VP of Customer Success', role: 'Executive Sponsor', priority: 'More live customer strategy time, faster risk flagging', sentiment: 'Champion' },
        { name: 'InfoSec Lead', role: 'Security & Governance', priority: 'Zero raw API keys or PII leaving approved boundaries', sentiment: 'Strict' },
        { name: 'CSMs (12)', role: 'Frontline End Users', priority: 'Hate clunky extra manual forms; want instant Slack digests', sentiment: 'Skeptical of new tools' }
      ],
      jdSkillsTested: [
        'Designing cross-platform SaaS automation (HubSpot + Zendesk + Slack)',
        'Enterprise AI privacy/ZDR governance',
        'Prompt engineering with strict output schemas',
        'Driving internal adoption across busy CSMs'
      ],
      questions: [
        'Sketch the exact 4-step automation pipeline from trigger (Zendesk/Gong event) to Slack/CRM output.',
        'What explicit security guardrails satisfy InfoSec before go-live?',
        'How will you measure success 30 days after launching the workflow?'
      ],
      idealApproach: [
        'Trigger automatically when a high-priority ticket opens or a Gong call ends → strip sensitive fields/emails → summarize via ZDR-approved Enterprise LLM API using a strict JSON template → post into internal #cs-risk-brief Slack channel + attach note to HubSpot Account timeline.',
        'Enforce Human-in-the-Loop strictly: internal briefs automate freely; external customer emails always save as DRAFTS awaiting human review.',
        'Track weekly hours saved (survey) + average escalation response time + CRM field completeness.'
      ]
    },
    assignment: {
      id: 'assign-w11',
      title: 'CS AI Workflow Blueprint & Tested Prompt Pack',
      deliverableType: 'Portfolio Automation Spec + 3 Prompts',
      estimatedTime: '60 min',
      brief: 'Design a complete HubSpot + Zendesk + AI workflow diagram (text/table spec) plus 3 production-ready prompts tailored for CSMs.',
      requirements: [
        'Document Trigger → Data Scrub → AI Step → Output Destination → Human Review gate.',
        'Explicitly state privacy/PII rules (what stays out of prompts).',
        'Include 3 complete copyable prompts: Call Recap, At-Risk Ticket Synthesis, and QBR Draft Generator.'
      ],
      rubric: [
        'Practical automation a CS Ops team could build in Zapier/Make in one afternoon',
        'Includes SOC 2 / ZDR / human-in-the-loop safety guardrails',
        'Prompts avoid fluff and define strict output structure'
      ],
      template: `# AI-Assisted CS Stack Blueprint & Prompt Pack

## 1. Automated Escalation Brief Workflow
1. Trigger: New Zendesk ticket with priority >= High OR tag "escalation"
2. Data Scrub: Strip tokens, emails, IP addresses, billing numbers
3. AI Step (ZDR Enterprise API): Output JSON { summary, severity_reason, renewal_impact, next_step }
4. Destination: Post to Slack #cs-alerts + log timeline note in HubSpot Company
5. Human Gate: CSM verifies facts before replying to customer

## 2. Prompt 1: Call Recap & Risk Scan
...

## 3. Prompt 2: 90-Day Ticket Trend Synthesis
...

## 4. Prompt 3: Executive QBR Narrative
...`,
      portfolioTip: 'Modern CS hiring managers actively test AI literacy — having a real ZDR-safe automation spec puts you ahead of 90% of candidates.'
    }
  },
  {
    week: 12,
    title: 'Life in Tech & CS Career',
    shortTitle: 'Life in Tech & CS Career',
    subtitle: 'Working in Tech, Mental Health, Equity Education & Career Planning',
    track: 'Career',
    icon: 'graduation',
    accentColor: 'border-t-rose-500',
    iconBg: 'bg-rose-50',
    iconText: 'text-rose-600',
    accentHex: '#e11d48',
    primaryCompany: 'Canonical',
    lessons: [
      {
        id: 'w12-l1',
        title: 'Mental Health & Sustainable Boundaries in High-Stakes CS',
        readTime: '11 min',
        summary: 'Protect your energy in a role that absorbs customer anxiety every day — avoid empathy fatigue, Slack hyper-vigilance, and burnout traps.',
        sections: [
          {
            heading: 'Why CSMs Burn Out Faster Than Almost Any Role',
            paragraphs: [
              'Customer Success sits at the emotional shock absorber of a tech company: angry customers ping you externally while Sales and Finance press you for renewal numbers internally. Without deliberate psychological boundaries, high-empathy performers burn out silently.'
            ],
            bullets: [
              'Separate Customer Urgency from Personal Identity: A P1 bug or lost renewal is an operational problem to solve — not a verdict on your human worth.',
              'Kill After-Hours Slack Creep: Turn off mobile Slack notifications outside working hours; escalate true P1 outages strictly via formal PagerDuty/on-call channels.',
              'Protect "Recovery Buffers": Never book 7 back-to-back Zoom calls without 15-minute reset windows to write notes and decompress.'
            ]
          }
        ],
        keyTakeaways: [
          'Sustainable high performance comes from clear rhythms and async boundaries, never perpetual firefighting.',
          'Flag unsustainable book overload early using hard data (hours per tier + ticket count) before burnout hits.'
        ],
        terms: [
          {
            term: 'Empathy Fatigue',
            definition: 'Emotional exhaustion resulting from continuously absorbing frustrated customers’ stress without adequate recovery or boundaries.',
            example: 'Taking a 5-minute walk after a tense de-escalation call resets cortisol before your next kickoff.'
          },
          {
            term: 'Async-First Culture',
            definition: 'An operating style (championed by remote companies like PostHog and Canonical) prioritizing clear written docs over endless synchronous status meetings.',
            example: 'Cutting status calls by 40% creates deep work time for real technical learning.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Ask About Burnout Culture in Interviews',
            kind: 'field-tip',
            body: 'Ask future teammates: "When a customer emails at 7 PM Friday, what is the team norm?" Their unguarded facial reaction tells you everything.'
          }
        ]
      },
      {
        id: 'w12-l2',
        title: 'Stock Options & Equity Education for Tech Employees',
        readTime: '14 min',
        summary: 'Decode ISOs, NSOs, RSUs, 409A valuations, vesting cliffs, dilution, and 90-day post-termination windows so you negotiate offers with clear eyes.',
        sections: [
          {
            heading: 'Cash Is Guaranteed — Equity Is an Educated Bet',
            paragraphs: [
              'Many startups hand out exciting option grants like "25,000 stock options!" without telling you the total shares outstanding, current preferred price, or post-termination exercise window. Never accept an equity number without calculating actual dollar ownership and dilution risk.'
            ],
            table: {
              headers: ['Equity Type', 'Typical Stage', 'What You Actually Get', 'Key Tax/Risk Factor'],
              rows: [
                ['ISO (Incentive Stock Option)', 'Early Startup (Seed–C)', 'Right to buy shares at Strike Price', 'Potential AMT tax + 90-day exit window!'],
                ['NSO (Non-Qualified Option)', 'Contractors / Execs', 'Right to buy shares at Strike Price', 'Ordinary income tax on spread at exercise'],
                ['RSU (Restricted Stock Unit)', 'Late Private / Public', 'Actual shares granted as they vest (no purchase)', 'Taxed as ordinary income when vested']
              ]
            },
            bullets: [
              'Always ask 4 questions before signing: (1) Total fully diluted shares outstanding? (2) Current 409A strike price? (3) Preferred price per share at last funding round? (4) Post-termination exercise window (90 days vs. 7–10 years)?',
              'Understand the 4-year Vesting / 1-year Cliff: Leave at Month 11 and you walk away with 0% of your options. Stay past Month 12 and 25% vests immediately, then 1/48th monthly.'
            ]
          }
        ],
        keyTakeaways: [
          'Number of shares is meaningless without dividing by Total Fully Diluted Shares.',
          'Play with the interactive Stock Options & Equity Modeler below to test realistic exit multiples and dilution!'
        ],
        terms: [
          {
            term: 'Strike Price (Exercise Price)',
            definition: 'The fixed price per share you must pay to purchase your vested stock options, typically set by an independent 409A valuation.',
            example: '10,000 options at a $1.50 strike price cost $15,000 cash to exercise.'
          },
          {
            term: 'Vesting Cliff',
            definition: 'Minimum tenure required before your first batch of equity becomes yours — standard SaaS is 1 year (25% vests at Month 12).',
            example: 'Leaving after 10 months forfeits 100% of unvested equity.'
          },
          {
            term: 'Dilution',
            definition: 'Reduction in your ownership percentage as the company issues new shares to investors in future funding rounds.',
            example: 'Raising Series B & C often dilutes earlier employee grants by 25–40% — though total dollar value can still grow strongly.'
          },
          {
            term: '90-Day Exercise Window',
            definition: 'A common legacy clause forcing departing employees to pay cash + taxes to buy vested options within 90 days of leaving or lose them forever.',
            example: 'Always negotiate or ask whether the company offers an extended 7–10 year exercise window.'
          }
        ],
        sideNotes: [
          {
            title: 'Try the Interactive Lab Below',
            kind: 'playbook',
            body: 'Scroll below to model an actual job offer inside our Stock Options & Equity Calculator — compare base salary trade-offs, dilution, and realistic exit multiples.'
          }
        ],
        embeddedLab: 'equity'
      },
      {
        id: 'w12-l3',
        title: 'Thriving in Distributed & Open-Source Tech Cultures',
        readTime: '10 min',
        summary: 'Succeed across globally distributed teams (like Canonical, PostHog, and TestGorilla) using sharp asynchronous writing and visible ownership.',
        sections: [
          {
            heading: 'Writing Is Your Superpower in Remote Tech',
            paragraphs: [
              'In co-located offices, charisma in the hallway buys visibility. In remote-first SaaS, clear written updates, crisp tickets, and reliable execution build your reputation globally. Write like an executive: bottom-line first, bullet key facts, tag owners explicitly, and respect time zones.'
            ]
          }
        ],
        keyTakeaways: [
          'Put your recommendation or blocker in Sentence 1 of every Slack post or email (BLUF: Bottom Line Up Front).',
          'Record short async Loom updates instead of scheduling unnecessary cross-timezone calls.'
        ],
        terms: [
          {
            term: 'BLUF',
            definition: 'Bottom Line Up Front — writing style placing the core decision, status, or ask in the opening sentence before background details.',
            example: '"Action needed by Thu: approve Option B renewal discount ($118k 2-yr). Context below."'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Written Interviews',
            kind: 'jd-insight',
            body: 'Canonical famously uses detailed written essay interviews to evaluate rigor, technical curiosity, and clarity before scheduling live calls.'
          }
        ]
      },
      {
        id: 'w12-l4',
        title: 'Evaluating Tech Offers & Negotiating Total Compensation',
        readTime: '10 min',
        summary: 'Negotiate base salary, variable split, sign-on bonus, and equity transparently without awkwardness.',
        sections: [
          {
            heading: 'The 4 Levers Inside Every CS Offer',
            paragraphs: [
              'Compensation negotiation is a professional conversation expected by every SaaS recruiter. Always anchor in market research and your documented portfolio value — and remember to optimize total risk-adjusted package (cash, OTE attainability, equity upside, learning curve).'
            ],
            bullets: [
              'Base Salary: Your compounding floor for future raises and mortgage/living stability.',
              'Variable % & Attainment: Ask what % of the CS team hit 100% quota over the last 4 quarters.',
              'Sign-On Bonus: Easiest lever to bridge an equity vesting gap or tight base budget.',
              'Professional Development Stipend: Ask for $1k–$3k/yr toward certs (SQL, AWS, Gainsight).'
            ]
          }
        ],
        keyTakeaways: [
          'Always ask to evaluate equity using total shares + preferred price + exit assumptions, never raw share counts.'
        ],
        terms: [
          {
            term: 'Preferred Price',
            definition: 'The latest price institutional investors paid per share during the most recent funding round — distinct from lower 409A strike prices.',
            example: 'Comparing strike price ($1.20) vs preferred price ($4.50) shows immediate paper spread.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Never Give the First Number Prematurely',
            kind: 'field-tip',
            body: 'Ask politely: "Could you share the budgeted compensation band for this level so we ensure alignment early?"'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w12',
      company: 'Canonical',
      roleTitle: 'Senior Customer Success Manager (Remote Offer Decision)',
      title: 'Comparing Two Competing Offers: Stable Enterprise Cash vs. Early-Stage Equity Upside',
      difficulty: 'Intermediate',
      businessModel: 'Evaluating personal risk/reward across an established profitable enterprise open-source leader vs. a high-growth Series B developer SaaS startup.',
      scenario: [
        'After completing your portfolio projects, you hold two strong offers. Offer A (Established Enterprise SaaS): $125,000 Base + $25,000 Variable ($150k OTE, 92% avg team attainment) + $0 equity + $2,500 learning stipend.',
        'Offer B (Series B DevTool Startup): $108,000 Base + $18,000 Variable ($126k OTE, 78% team attainment) + 20,000 ISOs (strike $1.50, 40M total shares diluted, last round preferred $3.80, 90-day post-exit exercise window, 1-yr cliff).'
      ],
      metrics: [
        { label: 'Offer A Cash OTE', value: '$150,000', note: '92% historical attainment' },
        { label: 'Offer B Cash OTE', value: '$126,000', note: '-$24k cash/yr vs Offer A' },
        { label: 'Offer B Ownership', value: '0.05%', note: '20k / 40M diluted shares' },
        { label: 'Exercise Cost', value: '$30,000', note: '20k × $1.50 strike price' }
      ],
      stakeholders: [
        { name: 'You (Candidate)', role: 'Senior CSM Applicant', priority: 'Optimize 3-year cash security, TCS skill growth & realistic upside', sentiment: 'Thoughtful' },
        { name: 'Offer B Recruiter', role: 'Talent Acquisition', priority: 'Close quickly with "20,000 options!" excitement', sentiment: 'Urgent' }
      ],
      jdSkillsTested: [
        'Calculating real equity ownership % & exercise cash risk',
        'Adjusting variable OTE by actual team attainment',
        'Evaluating 90-day exercise window downside',
        'Negotiating professionally across multiple levers'
      ],
      questions: [
        'What is Offer B’s equity actually worth if the startup exits at $400M (assuming 30% future dilution)? Subtract the $30k exercise cost.',
        'Compare expected Year-1 cash payout of Offer A vs. Offer B adjusted by historical quota attainment.',
        'Draft a polite, confident counter-proposal email to Offer B asking for better equity transparency and terms.'
      ],
      idealApproach: [
        'Expected Year-1 Cash: Offer A = $125k + ($25k × 0.92) = $148k. Offer B = $108k + ($18k × 0.78) = $122k (a $26k/yr cash gap!).',
        'Offer B Exit Math at $400M with 30% dilution: 0.05% × 0.70 = 0.035% ownership × $400M = $140,000 gross − $30k strike = $110k pre-tax over 4 years (~$27.5k/yr ONLY IF a $400M exit happens — otherwise $0!).',
        'Negotiate politely with Offer B for higher base ($118k+), extended exercise window (7–10 years), or accept Offer A if prioritizing certainty.'
      ]
    },
    rolePlay: {
      id: 'rp-w12',
      title: 'Negotiating Your Tech CS Offer & Equity Terms',
      company: 'Canonical',
      persona: 'Jordan Blake, Senior Tech Recruiter (Series B Startup)',
      objective: 'Ask sharp equity due-diligence questions politely and counter for a stronger base or extended exercise window without burning goodwill.',
      brief: 'The recruiter just congratulated you and eagerly emphasized "20,000 stock options!" alongside a base below your competing offer.',
      steps: [
        {
          id: 'rp12-s1',
          speaker: 'Jordan Blake',
          role: 'Senior Tech Recruiter',
          message: 'We’re thrilled to offer $108k base, $18k variable, plus 20,000 stock options! Most candidates jump at that equity grant — can you sign by Friday?',
          contextHint: 'Express genuine excitement first, then ask for the concrete numbers required to evaluate equity responsibly (fully diluted shares, preferred price, exercise window).',
          choices: [
            {
              label: 'Accept right away without checking dilution',
              quality: 'weak',
              responsePreview: '20,000 options sounds amazing! Send the DocuSign and I’ll sign tonight.',
              feedback: 'Accepting raw share counts blind can easily leave $20k–$50k on the table or lock you into a punishing 90-day exit window.',
              customerReaction: 'Awesome — we’ll get onboarding links sent right over.'
            },
            {
              label: 'Express enthusiasm + ask the 3 equity diligence questions',
              quality: 'strong',
              responsePreview: 'I’m genuinely excited about the team and role! Before I review the package with finality over the weekend, could you share three standard details so I can evaluate the 20,000 options accurately: total fully diluted shares outstanding, preferred price from the last round, and the post-termination exercise window?',
              feedback: 'Calm, confident, executive-level professionalism. Every legitimate tech recruiter respects candidates who understand equity math.',
              customerReaction: 'Great questions — it’s 40M fully diluted shares, $3.80 preferred price, and a standard 90-day exercise window.'
            },
            {
              label: 'Demand double the base abruptly',
              quality: 'weak',
              responsePreview: 'That base is way too low — I have another offer for $150k so match it or I’m out.',
              feedback: 'Ultimatums without nuance kill collaborative negotiation.',
              customerReaction: 'Understood — our band caps well below $150k base, so we may need to part ways.'
            }
          ]
        },
        {
          id: 'rp12-s2',
          speaker: 'Jordan Blake',
          role: 'Senior Tech Recruiter',
          message: 'Given the full picture, we’d love to close you next week. What would make this an easy yes for you?',
          contextHint: 'Bridge the cash gap with realistic levers: higher base, modest sign-on, or extended exercise window.',
          choices: [
            {
              label: 'Make a structured, reasonable counter anchored in math',
              quality: 'strong',
              responsePreview: 'Given the $26k expected cash gap versus my other offer and the 90-day exercise risk, if we can move base to $118k and explore either a $10k sign-on or confirm whether an extended exercise window is possible, I’m ready to sign next Tuesday.',
              feedback: 'Specific, respectful, anchored to real math, and gives the recruiter a clear path to say yes.',
              customerReaction: 'That’s really clear and fair — let me take $118k base and the sign-on check back to our VP today.'
            },
            {
              label: 'Say "just give me your very best number"',
              quality: 'acceptable',
              responsePreview: 'I’ll let you come back with whatever best offer you can put together.',
              feedback: 'Putting all the work back on the recruiter weakens your anchor — always propose a concrete, reasoned number.',
              customerReaction: 'We’ll probably nudge base up by $2k and keep equity flat then.'
            }
          ]
        }
      ],
      debriefPoints: [
        'Never evaluate equity without knowing Fully Diluted Shares, Strike Price, Preferred Price, and Exercise Window.',
        'Always adjust variable OTE by actual team quota attainment history.',
        'Negotiate warmly with specific, math-backed anchors.'
      ]
    },
    assignment: {
      id: 'assign-w12',
      title: 'Personal Offer Scorecard & Sustainable Work Charter',
      deliverableType: 'Portfolio Decision Matrix',
      estimatedTime: '45 min',
      brief: 'Use the interactive Equity Modeler to evaluate Offer A vs. Offer B side by side, plus define your own personal Sustainable Work Charter (burnout guardrails & async norms).',
      requirements: [
        'Calculate exact Year-1 expected cash and 4-year diluted exit upside at 2 exit multiples ($250M and $600M).',
        'Document 3 non-negotiable mental health / boundary habits for your CS career.',
        'Draft a 120-word polite offer counter-proposal email.'
      ],
      rubric: [
        'Accurate ownership % and strike cost subtraction',
        'Clear weighing of risk-adjusted cash vs. startup upside',
        'Practical, realistic boundary habits'
      ],
      template: `# Offer Decision Matrix & Sustainable Work Charter

## 1. Offer A vs. Offer B Math
- Offer A Expected Y1 Cash: $148,000 ($125k + 92% × $25k)
- Offer B Expected Y1 Cash: $122,000 ($108k + 78% × $18k)
- Offer B Ownership: 20,000 / 40,000,000 = 0.05% (pre-dilution)
- Exercise Cost: $30,000
- Net Pre-Tax Value @ $400M Exit (30% dilution): $110,000

## 2. Counter-Proposal Email Draft
...

## 3. My Sustainable CS Boundaries
1. ...
2. ...
3. ...`,
      portfolioTip: 'Use this scorecard every time you receive a real job offer — it often pays back $10k–$25k+ in one 15-minute email.'
    }
  }
];
