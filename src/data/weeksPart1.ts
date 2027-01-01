import { WeekModule } from '../types/course';

export const weeksPart1: WeekModule[] = [
  {
    week: 1,
    title: 'Foundations of Customer Success',
    shortTitle: 'Foundations of Customer Success',
    subtitle: 'The Customer Lifecycle, Getting Customers Started & Setting Expectations',
    track: 'Foundations',
    icon: 'compass',
    accentColor: 'border-t-indigo-500',
    iconBg: 'bg-indigo-50',
    iconText: 'text-indigo-600',
    accentHex: '#4f46e5',
    primaryCompany: 'PostHog',
    lessons: [
      {
        id: 'w1-l1',
        title: 'The Modern Customer Lifecycle & CS vs. Support vs. Sales',
        readTime: '12 min',
        summary: 'Understand why subscription SaaS lives or dies on recurring outcomes, how the full customer lifecycle maps from prospect to advocate, and where Technical Customer Success sits between Support, Sales, and Engineering.',
        sections: [
          {
            heading: 'Why Customer Success Exists in SaaS',
            paragraphs: [
              'In traditional software licensing, revenue arrived upfront when a customer signed a purchase order. In recurring SaaS and open-core enterprise models, the signed contract is only the starting line. A company only recoups its Customer Acquisition Cost when customers stay, adopt the product deeply, renew, and expand over multiple years.',
              'That structural shift created Customer Success: a proactive, outcome-driven discipline responsible for turning product capability into measurable business value. While Support solves reactive technical incidents and Account Executives close net-new revenue, a Customer Success Manager (CSM) owns the bridge between technical adoption and commercial longevity.'
            ],
            table: {
              headers: ['Function', 'Operating Mode', 'Core Question', 'Primary Metric'],
              rows: [
                ['Sales (AE / SDR)', 'Outbound & Closing', 'Will the buyer commit to solving this problem with us?', 'New ARR & Win Rate'],
                ['Customer Support', 'Reactive & Incident-Led', 'How do we restore normal service quickly?', 'FRT, MTTR & CSAT'],
                ['Customer Success (CSM)', 'Proactive & Outcome-Led', 'Is the customer achieving the ROI they bought us for?', 'GRR, NRR & Health Score'],
                ['Technical CS / TAM', 'Architectural & Proactive', 'Is the integration scalable, secure, and deeply embedded?', 'Adoption Depth & Time-to-Value']
              ]
            }
          },
          {
            heading: 'The 7 Stages of the Customer Lifecycle',
            paragraphs: [
              'High-performing CS teams map every touchpoint, automation, and human milestone to seven lifecycle stages. Notice how Technical Customer Success intersects heavily during Evaluation, Onboarding, Adoption, and Expansion — preventing technical debt from becoming a renewal blocker twelve months later.'
            ],
            steps: [
              { title: '1. Handover & Pre-Onboarding', detail: 'Sales passes the MEDDPICC discovery notes, technical architecture sketch, and promised business outcomes to CS before the customer ever hears "welcome."' },
              { title: '2. Kickoff & Onboarding', detail: 'Align executive sponsors and technical builders on scope, milestones, data sources, and a mutual definition of first value.' },
              { title: '3. First Value (Activation)', detail: 'The customer completes one meaningful workflow in production — for example, capturing live events in PostHog or launching their first HubSpot automated pipeline.' },
              { title: '4. Adoption & Enablement', detail: 'Expand usage beyond the founding champion to neighboring teams, advanced features, and automated integrations.' },
              { title: '5. Value Realization & Business Reviews', detail: 'Quantify ROI using telemetry and executive KPIs during quarterly or biannual Customer Objectives Reviews.' },
              { title: '6. Renewal & Risk Mitigation', detail: 'Validate procurement timelines, security reviews, and commercial terms 90–120 days ahead of the contract end date.' },
              { title: '7. Expansion & Advocacy', detail: 'Turn verified success into multi-year commitments, additional seats/modules, case studies, or peer referrals.' }
            ]
          }
        ],
        keyTakeaways: [
          'Recurring revenue means value must be re-earned every single quarter, not just at contract signature.',
          'Technical CSMs bridge product engineering and executive business goals without turning into a reactive ticket queue.',
          'Lifecycle transitions (especially Sales-to-CS handover) create the highest risk of misaligned expectations.'
        ],
        terms: [
          {
            term: 'ARR',
            definition: 'Annual Recurring Revenue — the normalized yearly value of active subscription contracts, excluding one-time services.',
            example: 'A customer paying $4,000/month on an annual plan represents $48,000 ARR.'
          },
          {
            term: 'Customer Acquisition Cost',
            definition: 'Total sales and marketing spend required to win one new paying customer. SaaS companies often need 12–18+ months of retention just to pay back CAC.',
            example: 'If CAC is $24k and gross margin contribution is $2k/month, payback happens at month 12.',
            formula: 'CAC = (Sales Spend + Marketing Spend) ÷ New Customers Acquired'
          },
          {
            term: 'MEDDPICC',
            definition: 'An enterprise sales qualification framework covering Metrics, Economic Buyer, Decision Criteria, Decision Process, Paper Process, Identify Pain, Champion, and Competition.',
            example: 'Reviewing the AE’s MEDDPICC notes tells the CSM who actually holds budget authority before kickoff.'
          },
          {
            term: 'TAM',
            definition: 'Technical Account Manager — a specialized TCS role focused on architecture guidance, escalation engineering, migrations, and enterprise technical health.',
            example: 'Canonical and Camunda rely heavily on TAMs for production Linux and BPMN cluster deployments.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: PostHog & Canonical',
            kind: 'jd-insight',
            body: 'Job descriptions for developer-first companies rarely ask for "relationship babysitters." They test whether you can read a customer’s technical stack, unblock engineers fast, and explain commercial tradeoffs directly.'
          },
          {
            title: 'Field Tip: Own the Seam',
            kind: 'field-tip',
            body: 'Most churn originates in the gaps between teams — between Sales and CS, or between CS and Support. Document every handover assumption in writing within 24 hours of a deal closing.'
          }
        ]
      },
      {
        id: 'w1-l2',
        title: 'Getting Customers Started: The First 14 Days',
        readTime: '10 min',
        summary: 'Learn how to eliminate post-sale buyer’s remorse with a crisp Welcome Sequence, clean internal handover, and stakeholder discovery that builds immediate momentum.',
        sections: [
          {
            heading: 'Defeating Buyer’s Remorse in Week One',
            paragraphs: [
              'The 48 hours after signing a contract are emotionally fragile. Your champion just staked their internal credibility on your platform. If radio silence follows the DocuSign completion, confidence evaporates immediately. Top CSMs send a concise, outcome-oriented welcome email within 24 hours containing three things: a clear point of contact, confirmation of the kickoff agenda, and one small pre-work task that makes kickoff productive.'
            ],
            codeBlock: {
              label: 'Template: High-Signal Welcome Email (Day 1)',
              language: 'text',
              content: `Subject: Welcome to [Product] — [Customer] kickoff & first 30-day plan

Hi [Champion],

Excited to partner with you and the [Team] group. [AE Name] shared that your top priority this quarter is [Specific Business Outcome from Discovery].

To make our kickoff call on [Date/Time] as concrete as possible:
1. Pre-call (5 min): Confirm the technical owner who can grant [API / SSO / Sandbox] access.
2. On the call: We will lock your 30-day First Value milestone, integration sequence, and weekly working cadence.
3. After the call: I will share a one-page Mutual Success Plan inside your shared workspace.

Nothing heavy needed beforehand — just reply with your preferred Slack channel email if you want a shared Connect channel live before Tuesday.

Best,
[Your Name]`
            }
          },
          {
            heading: 'Running the Internal Sales-to-CS Handover',
            paragraphs: [
              'Never ask a customer to repeat basic discovery questions they already answered three times during the sales cycle. Before meeting the customer, run a 20-minute internal handover with the AE and Solutions Engineer (SE) to surface hidden technical landmines, political blockers, and verbal promises.'
            ],
            bullets: [
              'Why did they buy right now? Look for the compelling event (audit deadline, incumbent renewal date, exec mandate).',
              'What was explicitly promised vs. placed on the future roadmap?',
              'Who is the Economic Buyer and did they attend the technical proof of concept?',
              'Which integration dependencies require external IT, security, or InfoSec approval?'
            ]
          }
        ],
        keyTakeaways: [
          'Respond within 24 business hours of contract close to preserve buyer momentum.',
          'Extract political and technical risks from the AE/SE before emailing the customer kickoff deck.',
          'Assign one tiny, friction-free pre-work step so builders arrive ready to configure.'
        ],
        terms: [
          {
            term: 'Compelling Event',
            definition: 'An external or executive deadline that forces a customer to deploy by a specific date.',
            example: 'A legacy contract expiring on June 30 or a SOC 2 audit scheduled for Q3.'
          },
          {
            term: 'Economic Buyer',
            definition: 'The stakeholder with final budget authority who can approve renewals, expansions, or cancellations.',
            example: 'Often the VP of Engineering, CIO, or RevOps Director rather than the day-to-day admin.'
          },
          {
            term: 'Time-to-Value',
            definition: 'The elapsed time from contract signature until the customer achieves their first measurable outcome in production.',
            example: 'Reducing PostHog instrumentation TTV from 21 days to 5 days dramatically increases annual retention.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Over-Promised Custom Work',
            kind: 'warning',
            body: 'If you discover during handover that the AE verbally promised an unsupported integration, flag your CS manager and AE immediately before kickoff. Never try to quietly absorb unbudgeted engineering promises.'
          }
        ]
      },
      {
        id: 'w1-l3',
        title: 'Setting Expectations & Building Psychological Safety',
        readTime: '11 min',
        summary: 'Master the art of defining boundaries, response SLAs, escalation paths, and mutual accountability so customers trust your honesty over empty cheerleading.',
        sections: [
          {
            heading: 'The Mutual Accountability Contract',
            paragraphs: [
              'Many junior CSMs accidentally train customers to treat them as on-demand consultants by saying "yes" to every request and apologizing for delays caused by the customer’s own engineering team. Sustainable relationships rest on transparent mutual accountability: clear ownership of vendor tasks, customer tasks, realistic timelines, and what happens when a milestone slips.'
            ],
            bullets: [
              'Support Channels & SLAs: Explain clearly when to file a P1 ticket vs. drop a quick Slack note vs. wait for the weekly working session.',
              'Scope Boundaries: Define what standard onboarding includes (e.g., SDK walkthrough, webhook verification) versus professional services (e.g., rewriting legacy SQL pipelines).',
              'Executive Visibility: Agree upfront on how red/yellow/green status updates will be communicated — bad news delivered early is management; bad news delivered late is a surprise.'
            ]
          },
          {
            heading: 'Saying "No" Without Breaking Trust',
            paragraphs: [
              'Technical customers respect directness and engineering honesty far more than vague optimism. Use the Validate → Constraint → Alternative framework whenever a feature request or unrealistic go-live date lands on your desk.'
            ],
            codeBlock: {
              label: 'Script: Validate → Constraint → Alternative',
              language: 'text',
              content: `"I hear why shipping the custom ERP sync before Friday's board meeting feels urgent (Validate). Because InfoSec hasn't approved the read-only service token yet, rushing production writes creates audit risk and we can't commit to that date safely (Constraint). Here are two realistic options: we run a verified CSV batch export on Thursday for the board slide, and schedule the automated API token review for next Tuesday (Alternative)."`
            }
          }
        ],
        keyTakeaways: [
          'Define SLA expectations, escalation channels, and scope limits during Week 1 — never after the first emergency.',
          'Early honesty builds credibility with VP-level technical buyers.',
          'Pair every "no" or timeline slip with a concrete trade-off or alternative path.'
        ],
        terms: [
          {
            term: 'SLA',
            definition: 'Service Level Agreement — contractual response and/or resolution time targets based on ticket severity (P1–P4).',
            example: 'A P1 production outage might carry a 1-hour initial response SLA, while a P3 how-to question carries 24 business hours.'
          },
          {
            term: 'Scope Creep',
            definition: 'Uncontrolled expansion of onboarding or project deliverables without adjusting timelines, resources, or budget.',
            example: 'Agreeing to migrate 4 historical data warehouses during a standard 30-day onboarding sprint.'
          },
          {
            term: 'RACI',
            definition: 'A responsibility matrix defining who is Responsible, Accountable, Consulted, and Informed for each milestone.',
            example: 'Customer IT is Responsible for SSO metadata upload; the CSM is Accountable for keeping onboarding on track.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Async Transparency',
            kind: 'playbook',
            body: 'At remote-first companies like PostHog and Canonical, written clarity replaces endless status calls. Post a crisp 5-line Friday summary in the shared channel listing Done, Next, and Blocked.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w1',
      company: 'PostHog',
      roleTitle: 'Customer Success Manager (Developer & PLG Accounts)',
      title: 'Converting a Messy Self-Serve Spike into a Structured $60k Team Account',
      difficulty: 'Foundational',
      businessModel: 'Usage-based, open-core Product OS (Product Analytics, Session Replay, Feature Flags, Surveys, Data Warehouse) combining high-velocity self-serve PLG with technical enterprise contracts.',
      scenario: [
        'A Series B fintech startup called PayFlow organically installed PostHog’s JS snippet three months ago. Usage exploded to 4.2M events/month after their growth PM enabled autocapture across every staging and production route.',
        'Last Friday, PayFlow signed an annual $60,000 committed-volume contract to unlock SSO/SAML, RBAC permissions, and higher rate limits. During the quick AE handover, you learn that their VP of Engineering never attended the deal call, billing alerts were ignored twice, and their data engineer is frustrated by duplicate anonymous events polluting their funnel charts.',
        'You have 24 hours before sending your first welcome communication and 4 days before the kickoff call.'
      ],
      metrics: [
        { label: 'Committed ARR', value: '$60,000', note: '12-month usage commit' },
        { label: 'Monthly Events', value: '4.2M', note: '38% suspected staging noise' },
        { label: 'Active Users', value: '19', note: '14 PMs, 5 engineers' },
        { label: 'Open Tickets', value: '3', note: 'Identity stitching questions' }
      ],
      stakeholders: [
        { name: 'Maya Chen', role: 'Lead Growth PM (Champion)', priority: 'Launch clean activation funnels before Q2 board review', sentiment: 'Enthusiastic' },
        { name: 'Devon Brooks', role: 'Staff Data Engineer', priority: 'Stop staging traffic polluting production metrics & minimize SDK overhead', sentiment: 'Skeptical' },
        { name: 'Priya Nair', role: 'VP of Engineering (Economic Buyer)', priority: 'Predictable billing, SSO compliance, and low maintenance', sentiment: 'Neutral / Absent' }
      ],
      jdSkillsTested: [
        'PLG-to-Enterprise lifecycle transition',
        'Internal handover risk diagnosis',
        'Expectation setting around usage-based billing',
        'Building trust with skeptical engineers'
      ],
      questions: [
        'What are the top three handover gaps you must resolve internally before emailing Maya and Devon?',
        'Draft the exact 30-day First Value milestone that wins over BOTH Maya (business value) and Devon (data hygiene).',
        'How will you bring Priya (VP of Engineering) into the lifecycle without sounding alarmist or going around Maya?',
        'What billing and SLA expectations do you set on Day 1 so PayFlow never suffers an invoice shock?'
      ],
      idealApproach: [
        'Pull actual event ingestion logs and billing filters before the kickoff so you arrive with hard evidence of the staging noise — earning Devon’s immediate respect.',
        'Define First Value around data integrity first: split staging vs. production projects, implement clean identify() calls, and configure billing threshold alerts at 75% and 90%.',
        'Frame an executive touchpoint with Priya strictly around SSO rollout confirmation and predictable spend governance.',
        'Set explicit async communication norms (shared Slack Connect for quick questions, Zendesk/support portal for ingestion bugs with SLA tracking).'
      ]
    },
    assignment: {
      id: 'assign-w1',
      title: 'Sales-to-CS Handover Checklist & Welcome Kit',
      deliverableType: 'Portfolio Template (SOP + Email)',
      estimatedTime: '60 min',
      brief: 'Create a reusable, hiring-manager-ready Sales-to-CS Handover Checklist and Day-1 Welcome Email tailored to the PayFlow / PostHog scenario (or a SaaS company you are interviewing with).',
      requirements: [
        'Include at least 10 concrete handover questions split across Commercial, Technical, and Stakeholder Political categories.',
        'Write a sub-180-word Day-1 Welcome Email that sets kickoff goals, one low-friction pre-work action, and channel norms.',
        'Include a compact RACI snapshot for the first 14 days (AE, SE, CSM, Customer Champion, Customer Engineer).'
      ],
      rubric: [
        'Addresses technical risks (SSO, environments, API limits), not just soft goals',
        'Welcome email is concise, scannable, and avoids generic filler',
        'Clearly establishes escalation paths and SLA expectations',
        'Ready to drop into a Notion or Google Doc interview portfolio'
      ],
      template: `# Sales-to-CS Handover SOP & Day-1 Welcome Kit

## 1. Account Snapshot
- Company: PayFlow (Series B Fintech)
- ARR / Term: $60,000 / 12 months
- Compelling Event: Q2 Board Review + SSO Audit Requirement

## 2. Internal Handover Checklist
### Commercial & Promises
- [ ] Confirmed signed scope vs. verbal roadmap requests
- [ ] Billing caps / overage alerts configured
- [ ] Renewal & procurement timeline documented

### Technical Architecture
- [ ] Production vs. staging project separation verified
- [ ] Key integrations / SDK versions listed
- [ ] Known data quality issues (duplicate events / identity stitching)

### Stakeholder Map
- [ ] Champion: Maya Chen (Growth PM)
- [ ] Technical Blocker: Devon Brooks (Staff Data Engineer)
- [ ] Economic Buyer: Priya Nair (VP Engineering)

## 3. 14-Day RACI Snapshot
| Milestone | AE | CSM | Customer PM | Customer Eng |
|---|---|---|---|---|
| Internal handover | R | A | I | I |
| Separate staging/prod projects | I | C | I | R |
| Set billing alerts | I | A | C | R |

## 4. Day-1 Welcome Email
Subject: ...

Hi Maya,

...`,
      portfolioTip: 'Recruiters love seeing concise, operational SOPs. Keep your email under 180 words and highlight exact business outcomes.'
    }
  },
  {
    week: 2,
    title: 'Onboarding & Customer Kickoff',
    shortTitle: 'Onboarding & Customer Kickoff',
    subtitle: 'Structured Onboarding, Kickoff Calls, Success Plans & First Value',
    track: 'Foundations',
    icon: 'rocket',
    accentColor: 'border-t-violet-500',
    iconBg: 'bg-violet-50',
    iconText: 'text-violet-600',
    accentHex: '#7c3aed',
    primaryCompany: 'HubSpot',
    lessons: [
      {
        id: 'w2-l1',
        title: 'Designing Structured 30-60-90 Day Onboarding',
        readTime: '13 min',
        summary: 'Replace ad-hoc weekly check-ins with milestone-driven onboarding phases that shorten Time-to-First-Value across SMB, Mid-Market, and Enterprise segments.',
        sections: [
          {
            heading: 'Milestone-Based vs. Time-Based Onboarding',
            paragraphs: [
              'Weak onboarding plans measure elapsed time ("Week 3: still waiting on IT"). Strong onboarding plans use exit gates: a customer does not graduate from Phase 1 (Technical Setup) until verified data flows reliably into production and key admins can authenticate via SSO.'
            ],
            table: {
              headers: ['Phase', 'Primary Objective', 'Key Exit Gate', 'Typical Owner'],
              rows: [
                ['Days 1–14: Foundation', 'Unblock access, data hygiene & architecture', 'SSO live + test data flowing', 'Customer IT + TCS'],
                ['Days 15–30: First Value', 'Launch 1 high-impact production workflow', 'Core team logs in weekly & ships workflow', 'Champion + CSM'],
                ['Days 31–60: Scale', 'Train end users & automate integrations', '80% licensed seats activated', 'Dept Leads + CSM'],
                ['Days 61–90: Optimize', 'Baseline ROI & transition to steady state', 'First value readout signed off by Sponsor', 'Exec Sponsor + CSM']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Use concrete exit gates instead of vague calendar checkboxes.',
          'Sequence one fast, visible win inside Day 30 to keep sponsors engaged through tougher technical integrations.'
        ],
        terms: [
          {
            term: 'Exit Gate',
            definition: 'A verifiable condition that must be met before a project transitions to the next onboarding phase.',
            example: 'All 4 sales managers pass a live pipeline test before legacy CRM read-access is sunset.'
          },
          {
            term: 'TTFV',
            definition: 'Time-to-First-Value — days elapsed from contract signature until a customer reaches their first tangible win (e.g., first automated email or live dashboard).',
            example: 'HubSpot tracks TTFV down to specific "aha" activations inside Sales and Marketing Hubs.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Segment the Touch',
            kind: 'field-tip',
            body: 'High-touch onboarding (weekly live calls) should be reserved for complex ARR tiers. Digital/pooled onboarding relies on crisp checklists, 3-minute Loom videos, and milestone-triggered nudges.'
          }
        ]
      },
      {
        id: 'w2-l2',
        title: 'Running an Executive-Grade Customer Kickoff Call',
        readTime: '12 min',
        summary: 'Learn the exact 45-minute kickoff run-of-show that aligns executives, technical owners, and end users without turning into a boring slide dump.',
        sections: [
          {
            heading: 'The 45-Minute Kickoff Run-of-Show',
            paragraphs: [
              'Most kickoff calls fail because the CSM reads 18 slides about their own company instead of confirming what success looks like for the customer. Invert the ratio: spend at least 60% of the call validating priorities, surfacing technical dependencies, and assigning dated next steps.'
            ],
            steps: [
              { title: '00–05 min: Frame & Confirm Agenda', detail: 'State the goal of the call and ask if anything changed politically or operationally since signing.' },
              { title: '05–15 min: Validate Desired Outcomes', detail: 'Play back the 2–3 business goals from Sales discovery and confirm concrete metrics (e.g., "cut lead response time from 4 hrs to 15 min").' },
              { title: '15–28 min: Architecture & Technical Readiness', detail: 'Walk through data sources, permissions, SSO, API keys, and InfoSec bottlenecks with the technical owner.' },
              { title: '28–38 min: Lock 30-Day Milestones & Owners', detail: 'Put names and real calendar dates next to the first 4 tasks in the shared Success Plan.' },
              { title: '38–45 min: Cadence & Next Meeting', detail: 'Confirm weekly working session, async channel rules, and send the recap inside 2 hours.' }
            ]
          }
        ],
        keyTakeaways: [
          'Read back Sales discovery notes as a hypothesis to confirm, never as blank questions.',
          'Never end a kickoff call without named owners and exact dates for the next 7 days.'
        ],
        terms: [
          {
            term: 'Run-of-Show',
            definition: 'A minute-by-minute facilitation agenda specifying speakers, goals, and transitions for a customer meeting.',
            example: 'Sharing the run-of-show 24 hours ahead ensures executives know which 10 minutes matter most to them.'
          },
          {
            term: 'Desired Outcome',
            definition: 'The measurable business result a customer needs to achieve, distinct from simply turning on software features.',
            example: 'Feature: "Set up workflows." Desired Outcome: "Recover 12% more stalled pipeline each quarter."'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: HubSpot Onboarding Specialists',
            kind: 'jd-insight',
            body: 'HubSpot explicitly interviews for your ability to keep calls consultative, energetic, and firmly anchored to customer timelines rather than reciting product documentation.'
          }
        ]
      },
      {
        id: 'w2-l3',
        title: 'Building Mutual Success Plans (MSPs) Customers Actually Use',
        readTime: '11 min',
        summary: 'Turn onboarding sprawl into a living, single-page workspace tracking executive KPIs, milestones, risks, and launch dates.',
        sections: [
          {
            heading: 'What Makes an MSP Stay Alive',
            paragraphs: [
              'A 40-row spreadsheet dies the day after kickoff. A winning Mutual Success Plan fits cleanly into one screen with four sections: Business Objectives (with baseline + target numbers), Critical Path Milestones (owner + due date + status), Open Risks & Mitigations, and Communication Cadence.'
            ],
            table: {
              headers: ['Section', 'Must Contain', 'Anti-Pattern to Avoid'],
              rows: [
                ['Executive Outcomes', 'Metric, current baseline, target, deadline', 'Vague goals like "improve efficiency"'],
                ['Critical Path', '5–8 gating tasks with single owners', 'Listing 50 micro-tasks no one reads'],
                ['Risks / Blockers', 'Dependency, impact, mitigation date', 'Hiding delays until red status'],
                ['Value Baseline', 'Pre-launch screenshot or export', 'Trying to prove ROI 9 months later with zero baseline']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Always capture baseline metrics during onboarding so you can prove ROI at renewal.',
          'Co-edit the MSP live during every weekly call — if it sits in an attachment folder, it is already dead.'
        ],
        terms: [
          {
            term: 'Mutual Success Plan',
            definition: 'A shared, living document aligning vendor and customer on business goals, dated milestones, owners, and technical dependencies.',
            example: 'Using a shared Notion or Dock workspace co-signed by the RevOps Director and CSM.'
          },
          {
            term: 'Critical Path',
            definition: 'The sequence of dependent tasks that directly determines the minimum possible go-live date.',
            example: 'If InfoSec takes 14 days to approve OAuth scopes, everything downstream of CRM sync sits on the critical path.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Single-Owner Rule',
            kind: 'warning',
            body: 'Never assign a task to "IT Team" or "Marketing." A task owned by a group is owned by nobody. Put one human name next to every milestone.'
          }
        ]
      },
      {
        id: 'w2-l4',
        title: 'Engineering First Value Under Technical Friction',
        readTime: '11 min',
        summary: 'Spot stalled implementations early and carve out a Minimum Viable Launch that proves momentum before complex migrations finish.',
        sections: [
          {
            heading: 'Designing the Minimum Viable Launch',
            paragraphs: [
              'When an enterprise customer insists on migrating every historical record, custom field, and ERP webhook before anyone logs in, onboarding drags to 120+ days and executive sponsorship evaporates. Your job is to slice scope into a safe Minimum Viable Launch (MVL) using one priority team and clean core workflows.'
            ],
            bullets: [
              'Pick the highest-pain team first (e.g., outbound SDR squad or core product analytics squad).',
              'Defer historical migrations beyond 12 months unless legally mandated.',
              'Celebrate the MVL publicly in Slack so the sponsor sees visible ROI before Phase 2 starts.'
            ]
          }
        ],
        keyTakeaways: [
          'Momentum beats perfection: ship a clean pilot workflow inside 30 days.',
          'Defer edge-case historical data cleanup until core users are already extracting daily value.'
        ],
        terms: [
          {
            term: 'Minimum Viable Launch',
            definition: 'The smallest production configuration that delivers measurable value to one real user group without blocking on long-tail customization.',
            example: 'Launching HubSpot Sales Hub for the 8-person UK team while North America finishes legacy data cleansing.'
          },
          {
            term: 'Time-to-First-Value Drift',
            definition: 'When onboarding stalls past its benchmark window due to hidden scope creep, absent admins, or unresolved security blockers.',
            example: 'Any account still at 0 active production workflows on Day 21 triggers a rescue playbook.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: The 2-Week Stall Check',
            kind: 'playbook',
            body: 'If a technical owner misses two consecutive deliverables, send a calm "Options Email" offering a 15-minute live co-working session or a paused timeline flag to the champion.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w2',
      company: 'HubSpot',
      roleTitle: 'Customer Onboarding Specialist / Technical CSM',
      title: 'Rescuing a Multi-Hub Migration Stuck in Dirty CRM Data',
      difficulty: 'Intermediate',
      businessModel: 'Integrated CRM & RevOps platform (Marketing, Sales, Service, Content, and Operations Hubs) driving multi-hub expansion and partner ecosystem adoption.',
      scenario: [
        'Northstar Logistics purchased HubSpot Sales Hub Enterprise and Marketing Hub Pro ($78,000 ARR) to replace a patchwork of spreadsheets, Mailchimp, and an aging legacy CRM.',
        'At kickoff, the VP of Sales demands "all 140,000 historical contacts and 8 years of email logs imported by Week 3." Meanwhile, the marketing manager admits 30% of contacts bounce or lack consent flags (GDPR risk), and the sole IT admin only has 2 hours per week for API integration work.'
      ],
      metrics: [
        { label: 'Annual Contract', value: '$78,000', note: '2 Hubs · 45 seats' },
        { label: 'Legacy Contacts', value: '140,000', note: '~30% stale/bounced' },
        { label: 'GDPR Consent Gaps', value: '42,000', note: 'High deliverability risk' },
        { label: 'IT Availability', value: '2 hrs/wk', note: 'Key integration bottleneck' }
      ],
      stakeholders: [
        { name: 'Marcus Hale', role: 'VP of Sales (Sponsor)', priority: 'Wants reps working inside HubSpot ASAP for Q3 forecast', sentiment: 'Impatient' },
        { name: 'Elena Gomez', role: 'Marketing Manager', priority: 'Preserve email sender reputation and GDPR compliance', sentiment: 'Anxious' },
        { name: 'Tomás Rivera', role: 'IT Systems Admin', priority: 'Protect bandwidth; hates messy CSV imports', sentiment: 'Overloaded' }
      ],
      jdSkillsTested: [
        'Managing conflicting internal stakeholders on kickoff',
        'Scoping an MVL under hard IT resource limits',
        'Email deliverability & GDPR data hygiene literacy',
        'Constructing a realistic 30-60-90 Mutual Success Plan'
      ],
      questions: [
        'How do you push back on importing all 140,000 raw contacts on Day 1 without losing Marcus’s executive support?',
        'Propose a phased data migration plan covering active pipeline, consent verification, and domain warm-up.',
        'How would you restructure onboarding tasks to respect Tomás’s 2 hrs/week bandwidth cap?'
      ],
      idealApproach: [
        'Anchor pushback in business risk: importing 42k unverified contacts immediately destroys domain deliverability and risks GDPR fines — hurting sales outreach too.',
        'Propose an MVL: import only active deals and engaged contacts from the past 18 months (~22k clean records) for Sales Hub launch by Day 21; archive older cold records in read-only export while cleaning.',
        'Pre-package CSV field-mapping templates and record async walkthroughs so Tomás spends his 2 hours only on high-leverage API tokens and DNS/DKIM authentication.'
      ]
    },
    rolePlay: {
      id: 'rp-w2',
      title: 'The Over-Ambitious Kickoff Call',
      company: 'HubSpot',
      persona: 'Marcus Hale, VP of Sales at Northstar Logistics',
      objective: 'Align on a realistic Minimum Viable Launch and prevent toxic legacy data from derailing Day-30 first value.',
      brief: 'You are 18 minutes into your kickoff call. Marcus just interrupted the data mapping slide to demand a full 140,000-record lift-and-shift by next Friday.',
      steps: [
        {
          id: 'rp2-s1',
          speaker: 'Marcus Hale',
          role: 'VP of Sales',
          message: 'Look, I appreciate the structured phases, really. But I told the CEO my entire 45-person team drops the old CRM next Friday. Just pull in all 140,000 contacts this week and we’ll tidy up fields later.',
          contextHint: 'Marcus is feeling executive pressure on timing. Calling him unrealistic will trigger defensiveness; ignoring GDPR/deliverability risk will blow up Month 2.',
          choices: [
            {
              label: 'Agree immediately to keep him happy',
              quality: 'weak',
              responsePreview: 'Sure Marcus, we can export and bulk import all 140,000 rows by Thursday so your team hits Friday.',
              feedback: 'Saying yes blindly creates severe deliverability damage, breaks GDPR compliance, and guarantees a chaotic rollout that undermines your credibility in Week 3.',
              customerReaction: 'Great, make sure Elena sends the marketing blasts next Monday too — wait, why are emails landing in spam?'
            },
            {
              label: 'Validate urgency, quantify risk, offer MVL option',
              quality: 'strong',
              responsePreview: 'I get why hitting next Friday matters for your CEO commit. The risk of pulling all 140k uncleaned rows is a 30% bounce spike that blacklists your sending domain and breaks reps’ pipeline views. What if we load your active deals plus last-18-month engaged contacts by Thursday so all 45 reps sell live Friday, while Marketing scrubs the legacy archive in parallel?',
              feedback: 'Strong response: validates his deadline, frames the technical constraint as business impact, and protects the launch with a concrete phased win.',
              customerReaction: 'Okay, that makes sense. If all 45 reps can log live deals by Friday and I don’t lose our sending domain, I can live with staging the older contacts.'
            },
            {
              label: 'Delay the entire launch by 6 weeks',
              quality: 'acceptable',
              responsePreview: 'That isn’t possible safely. Let’s push go-live out six weeks so Marketing and IT can audit every row first.',
              feedback: 'Technically safer, but overly rigid — stalling go-live by 6 weeks kills executive enthusiasm when a phased launch could keep reps productive.',
              customerReaction: 'Six weeks? My CEO will ask why we just spent $78k to sit in spreadsheets all quarter.'
            }
          ]
        },
        {
          id: 'rp2-s2',
          speaker: 'Marcus Hale',
          role: 'VP of Sales',
          message: 'Fine, let’s run the phased launch. But Tomás from IT just texted that he can only give us two hours before next Friday. Who’s actually doing the heavy lifting here?',
          contextHint: 'Clarify mutual ownership clearly so your team isn’t stuck doing unbudgeted manual work, while maximizing Tomás’s limited 2 hours.',
          choices: [
            {
              label: 'Hand him a 2-hour high-leverage IT checklist',
              quality: 'strong',
              responsePreview: 'Great question — let’s protect Tomás’s time completely. We’ll reserve his 2 hours strictly for what only IT can do: DNS/DKIM authentication and SSO setup. I’ll send a pre-mapped field template and 4-minute Loom so Elena’s team can run the clean CSV import independently.',
              feedback: 'Spot on: keeps RACI crystal clear, respects scarce IT bandwidth, and leverages enablement instead of heroics.',
              customerReaction: 'Perfect. Keep it tight for Tomás and I’ll stay out of your way until our Day-10 checkpoint.'
            },
            {
              label: 'Promise to log in and clean their spreadsheet yourself',
              quality: 'weak',
              responsePreview: 'No worries at all — email me the raw dump and I’ll manually scrub duplicates and configure your domain over the weekend.',
              feedback: 'This destroys boundaries, creates liability around customer data governance, and doesn’t scale across a real book of business.',
              customerReaction: 'Awesome — while you’re in there, can you rewrite our 12 outreach sequences too?'
            },
            {
              label: 'Tell him to escalate to the CIO for more IT time',
              quality: 'acceptable',
              responsePreview: 'Two hours probably isn’t enough. Can you ask the CIO to pull Tomás off his other project this week?',
              feedback: 'Asking for more bandwidth can work, but try scoping down IT’s required tasks first before escalating internally.',
              customerReaction: 'He’s mid-migration on our ERP — let’s work with the two hours we actually have.'
            }
          ]
        }
      ],
      debriefPoints: [
        'Anchor pushback in customer risk (deliverability, adoption, compliance) rather than internal vendor rules.',
        'Always pair a "no" on scope with a fast "yes" on Minimum Viable Launch.',
        'Protect scarce customer IT hours by separating admin-only tasks (SSO/DNS) from business-owner tasks.'
      ]
    },
    assignment: {
      id: 'assign-w2',
      title: '30-60-90 Day Mutual Success Plan & Kickoff Deck Outline',
      deliverableType: 'Portfolio Document (MSP)',
      estimatedTime: '75 min',
      brief: 'Build a complete, client-ready one-page Mutual Success Plan for Northstar Logistics’ HubSpot rollout (or a B2B SaaS onboarding of your choice), complete with exit gates and a 45-minute kickoff run-of-show.',
      requirements: [
        'Define 3 measurable desired outcomes with baseline vs. target metrics.',
        'List 4 onboarding phases with hard exit gates and single-named owners.',
        'Include an explicit risk register with at least 3 risks and mitigations.',
        'Attach a concise 5-block kickoff call agenda.'
      ],
      rubric: [
        'Clear distinction between MVL (Day 30) and full historical migration',
        'Single owner assigned to every task — no vague team names',
        'Addresses GDPR/email deliverability hygiene practically',
        'Readable by a busy VP of Sales in under 2 minutes'
      ],
      template: `# Mutual Success Plan: Northstar Logistics × HubSpot

## Desired Business Outcomes
1. Active pipeline visibility: From spreadsheet forecasts → 100% live HubSpot deals (Target: Day 30)
2. Email deliverability health: Hard bounce rate < 2% across Q3 campaigns
3. Rep adoption: 85%+ Weekly Active Users across 45 Sales reps by Day 60

## 30-60-90 Phased Milestones & Exit Gates
- Phase 1 (Days 1–14): DNS/DKIM + SSO + active 18-mo clean contacts loaded (Gate: 0 SSO errors)
- Phase 2 (Days 15–30): MVL launch with Sales pipeline + 3 core sequences (Gate: 35+ reps logging deals)
- Phase 3 (Days 31–60): Marketing consent audit & legacy archive cleanup
- Phase 4 (Days 61–90): Attribution readout & QBR baseline

## Risk Register
- Risk 1: Low IT bandwidth (2 hrs/wk) → Mitigation: Reserve IT solely for DNS/SSO
- Risk 2: Legacy bounce rate (30%) → Mitigation: Hold unverified contacts out of main sender pool

## 45-Minute Kickoff Agenda
1. 0–5m: Alignment & compelling event
2. 5–15m: Confirm 3 desired outcomes
3. 15–28m: Technical/GDPR dependencies
4. 28–38m: Assign dated Phase 1–2 owners
5. 38–45m: Weekly cadence & Slack norms`,
      portfolioTip: 'Pair this MSP with a sample recap email showing how you keep executive sponsors looped in without flooding their inbox.'
    }
  },
  {
    week: 3,
    title: 'Customer Engagement & Value Realization',
    shortTitle: 'Customer Engagement & Value Realization',
    subtitle: 'Keeping Customers Engaged, Proactive Outreach, Enablement & Business Reviews',
    track: 'Core Skills',
    icon: 'users',
    accentColor: 'border-t-blue-500',
    iconBg: 'bg-blue-50',
    iconText: 'text-blue-600',
    accentHex: '#2563eb',
    primaryCompany: 'TestGorilla',
    lessons: [
      {
        id: 'w3-l1',
        title: 'Keeping Customers Engaged Beyond Onboarding',
        readTime: '11 min',
        summary: 'Prevent the "post-onboarding drop-off" using signal-based outreach, multi-threading across departments, and role-specific value touches.',
        sections: [
          {
            heading: 'Why Check-In Emails Get Ignored',
            paragraphs: [
              'Nothing guarantees an inbox ignore faster than "Just checking in to see if you need anything!" Busy executives and technical leads do not owe you a status chat. Every proactive touch must bring either a fresh insight from their usage data, a relevant peer benchmark, a shortcut to save time, or an early risk warning.'
            ],
            bullets: [
              'Usage Benchmark Touch: "Teams in recruiting who pair coding tests with situational judgment cut screening hours by 34% — you’ve only enabled the former."',
              'Feature Release Touch: "We shipped webhook retry logging this week — directly solving the timeout issue Devon flagged in March."',
              'Champion Change Touch: "Saw a new Head of Talent joined on LinkedIn — happy to run a 20-minute onboarding recap so she inherits your setup cleanly."'
            ]
          }
        ],
        keyTakeaways: [
          'Ban "just checking in" forever — lead every outreach with data, peer benchmarks, or concrete relief.',
          'Always multi-thread to at least 3 stakeholders (executive, admin, daily builder) to survive turnover.'
        ],
        terms: [
          {
            term: 'Multi-Threading',
            definition: 'Building active relationships with multiple stakeholders across different levels and departments inside an account.',
            example: 'If your champion leaves next month, knowing the Recruiting Ops Lead and VP of People prevents blind churn.'
          },
          {
            term: 'Single-Threaded Risk',
            definition: 'A high churn exposure where an account relies on just one champion with no executive or peer relationships.',
            example: 'Over 40% of preventable SMB churn occurs within 90 days of a single champion changing jobs.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Track LinkedIn Job Changes',
            kind: 'field-tip',
            body: 'Champion departures are simultaneously your biggest churn alert AND your best warm expansion lead into their next company. Set automated alerts inside your CRM or sales intelligence tool.'
          }
        ]
      },
      {
        id: 'w3-l2',
        title: 'Proactive Engagement Cadences & Digital Touch',
        readTime: '10 min',
        summary: 'Design scalable high-touch, mid-touch, and pooled engagement models so your best hours go to accounts with real risk or expansion upside.',
        sections: [
          {
            heading: 'Matching Effort to Potential Value',
            paragraphs: [
              'Not every customer deserves a weekly Zoom call — and many technical buyers actively prefer async clarity. Structure your portfolio by ARR tier, technical complexity, and growth potential so you stay proactive without burning out.'
            ],
            table: {
              headers: ['Segment', 'Live Cadence', 'Async / Digital Touches', 'Primary Goal'],
              rows: [
                ['Strategic / Enterprise', 'Bi-weekly working + Quarterly COR', 'Custom Loom insights, Slack Connect', 'Multi-year NRR & exec alignment'],
                ['Mid-Market', 'Monthly pulse + Biannual Review', 'Health-triggered outreach, webinars', 'Adoption breadth & seat expansion'],
                ['SMB / Tech-Touch', 'On-demand office hours', 'Lifecycle emails, in-app nudges, academy', 'Self-serve activation & GRR']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Reserve live calls for strategic alignment, complex debugging, and renewals.',
          'Automate predictable adoption nudges so human CSMs focus on judgment and relationship depth.'
        ],
        terms: [
          {
            term: 'Tech-Touch (Pooled CS)',
            definition: 'Scalable Customer Success using automated lifecycle messaging, documentation, webinars, and pooled office hours rather than 1:1 dedicated CSMs.',
            example: 'Managing 120 TestGorilla Starter/Pro customers via milestone-triggered emails and weekly live Q&A clinics.'
          },
          {
            term: 'Adoption Depth',
            definition: 'How broadly and deeply a customer uses sticky, high-value features beyond basic login activity.',
            example: 'Using ATS integrations and custom scoring weights signals far higher stickiness than sending one standalone quiz.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: High-Volume SaaS CSMs',
            kind: 'jd-insight',
            body: 'In interviews for TestGorilla or HubSpot Mid-Market roles, explain how you triage a 45–80 account book using health triggers rather than reacting to the loudest emailer.'
          }
        ]
      },
      {
        id: 'w3-l3',
        title: 'Empowering Customers Through Enablement',
        readTime: '11 min',
        summary: 'Stop being a crutch. Build repeatable admin certifications, role-based playbooks, and train-the-trainer sessions that make customers self-sufficient.',
        sections: [
          {
            heading: 'The Train-the-Trainer Multiplier',
            paragraphs: [
              'If a customer pings you every time a new hire joins or a report needs cloning, you have built dependency instead of enablement. Invest onboarding energy into empowering 2–3 internal power users who champion best practices inside their own org.'
            ],
            bullets: [
              'Record crisp 3–5 minute Loom walkthroughs tied to specific roles (Admin vs. Recruiter vs. Hiring Manager).',
              'Run hands-on labs where the customer clicks the buttons while you coach — watching you screen-share produces zero muscle memory.',
              'Share an internal "One-Page Cheat Sheet" tailored to their exact naming conventions and compliance rules.'
            ]
          }
        ],
        keyTakeaways: [
          'Always let the customer drive the mouse during training sessions.',
          'Create role-specific micro-videos rather than 60-minute generic feature tours.'
        ],
        terms: [
          {
            term: 'Power User (Champion)',
            definition: 'A daily customer user who masters the product, advocates internally, and trains teammates organically.',
            example: 'A Senior Talent Partner who standardizes TestGorilla scoring rubrics across five hiring squads.'
          },
          {
            term: 'Customer Enablement',
            definition: 'Equipping customer teams with structured knowledge, workflows, and confidence so they succeed independently.',
            example: 'Internal Slack tips channel + quarterly new-hire bootcamps.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Measure Enablement',
            kind: 'playbook',
            body: 'Good enablement shows up in metrics: fewer "how-to" tickets, higher Weekly Active Users (WAU), and smoother expansion into new departments.'
          }
        ]
      },
      {
        id: 'w3-l4',
        title: 'Running Memorable Business Reviews (EBRs / CORs)',
        readTime: '12 min',
        summary: 'Shift Business Reviews away from backward-looking "here is your ticket count" slide decks into forward-looking executive strategy sessions.',
        sections: [
          {
            heading: 'The 20 / 30 / 50 Rule for Business Reviews',
            paragraphs: [
              'Executives hate Quarterly Business Reviews (QBRs) that simply recite charts they can already view on a dashboard. Great Customer Objectives Reviews (CORs) spend 20% celebrating verified ROI against baseline goals, 30% diagnosing adoption gaps or peer benchmarks, and 50% aligning on next quarter’s business priorities and product roadmap.'
            ],
            steps: [
              { title: '20% — Look Back (Value Delivered)', detail: 'Tie usage directly to executive dollars or hours saved (e.g., "410 engineering screening hours reclaimed in Q2").' },
              { title: '30% — Benchmarks & Honest Gaps', detail: 'Share one candid area where the customer lags peer benchmarks and propose a concrete fix.' },
              { title: '50% — Look Forward (Strategic Roadmap)', detail: 'Ask where the business is heading in the next 6 months and co-design 2 measurable priorities plus preview relevant releases.' }
            ]
          }
        ],
        keyTakeaways: [
          'Rename "QBR" to "Customer Objectives Review" when helpful — focus on their goals, not your product usage.',
          'Always send an executive pre-read 48 hours ahead and verify one hard metric before the meeting.'
        ],
        terms: [
          {
            term: 'EBR / COR',
            definition: 'Executive Business Review / Customer Objectives Review — a strategic milestone meeting aligning vendor impact with executive business goals.',
            example: 'Confirming hiring velocity gains with the VP of People before discussing next year’s seat expansion.'
          },
          {
            term: 'Benchmark',
            definition: 'Comparative anonymized performance data from similar customers (industry, size, region) that contextualizes usage.',
            example: 'Showing a customer their 58% candidate completion rate vs. the 79% SaaS median.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Never Surprise Sponsors',
            kind: 'warning',
            body: 'If you plan to mention a red risk metric or propose an upsell budget inside an EBR, socialize it 1:1 with your champion at least 3 days earlier.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w3',
      company: 'TestGorilla',
      roleTitle: 'Customer Success Manager (Mid-Market Hiring Accounts)',
      title: 'Re-Engaging a Seasonal Hiring Team After Post-Peak Usage Drop-Off',
      difficulty: 'Intermediate',
      businessModel: 'Skills-based pre-employment assessment SaaS sold via annual credit/seat tiers, heavily reliant on ATS integrations (Greenhouse, Lever, Workday) and consistent recruiting workflows.',
      scenario: [
        'BrightCart E-Commerce signed a $42,000 annual TestGorilla plan 5 months ago ahead of a major warehouse and engineering hiring sprint. During Months 1–3, they assessed 1,400 candidates.',
        'Over the past 60 days, assessments dropped 82% because Q2 hiring paused. Even more concerning, their Greenhouse ATS integration is still disconnected — recruiters download PDFs manually — and your champion (a Talent Ops Manager) hasn’t replied to two check-in emails. Renewal is 7 months away, and finance is scrutinizing unused SaaS spend.'
      ],
      metrics: [
        { label: 'Annual ARR', value: '$42,000', note: 'Annual contract' },
        { label: '60-Day Assessment Δ', value: '-82%', note: 'Seasonal hiring pause' },
        { label: 'ATS Integration', value: 'Not Live', note: 'Manual PDF downloads' },
        { label: 'Time to Renewal', value: '7 Months', note: 'Finance audit window upcoming' }
      ],
      stakeholders: [
        { name: 'Hannah Okafor', role: 'Talent Ops Manager (Champion)', priority: 'Reduce recruiter admin burnout during surges', sentiment: 'Unresponsive' },
        { name: 'David Kim', role: 'VP of People', priority: 'Prove ROI & justify SaaS tools before Q3 budget freeze', sentiment: 'Skeptical' },
        { name: 'Chris Patel', role: 'HRIS / Greenhouse Admin', priority: 'Avoid brittle webhooks and permission headaches', sentiment: 'Busy' }
      ],
      jdSkillsTested: [
        'Diagnosing seasonal vs. structural churn risk',
        'Driving sticky ATS integration adoption during quiet windows',
        'Designing value-led proactive outreach (no "just checking in")',
        'Reframing a Business Review around ROI and efficiency'
      ],
      questions: [
        'Why is a hiring pause the BEST moment (not the worst) to enable the Greenhouse integration?',
        'Write a crisp, high-value outreach email to Hannah that gets a reply without sounding needy.',
        'How will you quantify TestGorilla’s ROI from Months 1–3 for David Kim’s upcoming finance review?',
        'What metrics belong on your next 30-minute Customer Objectives Review agenda?'
      ],
      idealApproach: [
        'Turn the quiet window into an advantage: configuring Greenhouse ATS webhooks and standardized role templates takes 45 minutes now, saving hundreds of hours during the next Q4 hiring rush.',
        'Lead outreach with hard ROI from the 1,400 assessed candidates (e.g., recruiter screening hours saved + interview-to-offer pass rate lift) plus one concrete integration fix.',
        'Multi-thread gently by sending David Kim an executive 1-page Q1/Q2 Impact Brief highlighting time saved and readiness for peak season.'
      ]
    },
    assignment: {
      id: 'assign-w3',
      title: 'Customer Objectives Review (COR) Brief & Re-Engagement Playbook',
      deliverableType: 'Portfolio One-Pager + Email Sequence',
      estimatedTime: '60 min',
      brief: 'Produce a 1-page COR Executive Summary and a 3-touch signal-based re-engagement email sequence for BrightCart E-Commerce.',
      requirements: [
        'Quantify hiring ROI using realistic assumptions clearly labeled (e.g., screening hours saved per candidate).',
        'Follow the 20/30/50 split across Value Delivered, Benchmark Gap (ATS integration), and Forward Roadmap.',
        'Write 3 distinct proactive touches (Value Insight, Technical Shortcut, Exec Brief) with zero "just checking in" filler.'
      ],
      rubric: [
        'Clear math connecting product usage to dollars/hours saved',
        'Directly addresses the missing Greenhouse ATS integration',
        'Appropriate tone for both Talent Ops and VP of People',
        'Clean executive formatting'
      ],
      template: `# Customer Objectives Review: BrightCart × TestGorilla

## 1. Value Delivered (20% — Look Back)
- Candidates screened: 1,400 across Warehouse & Engineering
- Estimated screening hours saved: ~350 hrs (assuming 15 min/resume manual review)
- Outcome: Peak hiring surge completed 9 days ahead of target

## 2. Benchmark Gap & Opportunity (30%)
- Manual PDF export adds ~4 min/candidate of recruiter admin
- Peer benchmark: Customers using native Greenhouse ATS sync save 6+ hrs/week and see 22% faster candidate response times

## 3. Next 90-Day Roadmap (50% — Look Forward)
1. Enable Greenhouse API integration during quiet window (Owner: Chris + TCS)
2. Lock 3 standardized role templates ahead of Q4 surge (Owner: Hannah)
3. Share finalized ROI brief prior to Q3 Finance audit (Owner: CSM)

## 4. 3-Touch Re-Engagement Sequence
- Touch 1 (Day 0): ROI snapshot + quiet-window ATS offer
- Touch 2 (Day 5): 2-minute Greenhouse setup preview Loom
- Touch 3 (Day 12): Executive summary copy to VP of People`,
      portfolioTip: 'Recruiters scan for commercial math. Always tie usage numbers to hours reclaimed, cost avoided, or faster time-to-hire.'
    }
  },
  {
    week: 4,
    title: 'Customer Health & Risk Management',
    shortTitle: 'Customer Health & Risk Management',
    subtitle: 'Health Scoring, Churn Analysis & At-Risk Customer Intervention',
    track: 'Core Skills',
    icon: 'heart',
    accentColor: 'border-t-indigo-500',
    iconBg: 'bg-indigo-50',
    iconText: 'text-indigo-600',
    accentHex: '#4f46e5',
    primaryCompany: 'Canonical',
    lessons: [
      {
        id: 'w4-l1',
        title: 'Designing Weighted Customer Health Scores',
        readTime: '13 min',
        summary: 'Combine product telemetry, support friction, executive sentiment, and commercial signals into a reliable early-warning health model — and avoid vanity scoring.',
        sections: [
          {
            heading: 'Leading vs. Lagging Indicators',
            paragraphs: [
              'A health score built solely on NPS surveys and last month’s logins only warns you after the customer already started evaluating competitors. Effective Technical CS models blend leading technical indicators (API error rate, integration adoption, active admins) with commercial and relationship signals (champion tenure, renewal engagement, overdue invoices).'
            ],
            table: {
              headers: ['Dimension', 'Example Weight', 'Metric Signals', 'Risk Trigger'],
              rows: [
                ['Product Adoption & Depth', '35%', 'WAU/MAU, core workflows, API usage', 'Drop >25% vs 90-day baseline'],
                ['Technical & Support Health', '20%', 'Open P1/P2 bugs, SLA breaches, MTTR', '2+ unresolved P1/P2 tickets >14 days'],
                ['Relationship & Sentiment', '20%', 'Exec engagement, champion turnover, CSAT', 'Champion departs or zero reply >30 days'],
                ['Commercial & Value', '25%', 'ROI documented, invoice status, license util.', '<60% seat utilization at 120d to renewal']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Validate your health score quarterly against actual churned vs. renewed cohorts — tweak weights based on real data.',
          'Always apply an automatic "Red Override" when a champion departs or a P1 security outage remains unresolved.'
        ],
        terms: [
          {
            term: 'Health Score',
            definition: 'A composite 0–100 index synthesizing product usage, support, relationship, and commercial signals to predict renewal likelihood.',
            example: 'Scores 80–100 (Green), 55–79 (Amber), and 0–54 (Red) trigger distinct CSM playbooks.'
          },
          {
            term: 'Red Override',
            definition: 'A hard governance rule that immediately marks an account Red regardless of high usage numbers when a fatal risk occurs.',
            example: 'Usage is 95%, yet the CIO announces a company-wide consolidation onto a competing platform.'
          },
          {
            term: 'Watermelon Account',
            definition: 'An account that looks Green on the outside (high license usage or polite emails) but is actually Red underneath (executive dissatisfaction or silent competitor POC).',
            example: 'Engineers love the product while the CFO prepares to cancel because nobody documented ROI.'
          }
        ],
        sideNotes: [
          {
            title: 'Try the Interactive Lab Below',
            kind: 'playbook',
            body: 'Scroll below to experiment with our live Customer Health Score Modeler — test how shifts in support escalations, usage, and executive alignment move an account from Green to Red.'
          }
        ],
        embeddedLab: 'health-score'
      },
      {
        id: 'w4-l2',
        title: 'Churn Deep Dive: Root Cause Analysis & Post-Mortems',
        readTime: '11 min',
        summary: 'Classify churn honestly across controllable vs. uncontrollable drivers so Product, Sales, and CS fix systemic leaks instead of trading blame.',
        sections: [
          {
            heading: 'The 5 True Root Causes of Churn',
            paragraphs: [
              'Most CRM churn dropdowns say "Budget Cuts" or "Price Too High." In reality, those are usually symptoms. Customers rarely cut software that produces unmistakable ROI inside a critical workflow. Run blameless churn post-mortems within 14 days of a cancellation to separate controllable execution failures from true market events.'
            ],
            bullets: [
              'Bad-Fit Acquisition: Sales sold to a segment or use case the product cannot reliably serve.',
              'Failed Onboarding: Customer never achieved First Value within 60 days.',
              'Unresolved Technical Friction: Recurring bugs, latency, compliance gaps, or broken integrations.',
              'Executive / Champion Change: New leadership brings an incumbent vendor without understanding existing ROI.',
              'True External Shock: Acquisition, bankruptcy, or total business shutdown.'
            ]
          }
        ],
        keyTakeaways: [
          'Challenge "price" as a churn reason — ask whether they lacked value proof, budget authority, or a technical fit.',
          'Quantify ARR lost per root cause quarterly to justify product engineering investments.'
        ],
        terms: [
          {
            term: 'Gross Churn',
            definition: 'Percentage of starting ARR lost over a period from cancellations and contractions, excluding any expansion upside.',
            example: 'Losing $80k from a $1M starting cohort equals 8% gross ARR churn.'
          },
          {
            term: 'Contraction',
            definition: 'A downsell where a customer stays subscribed but reduces seats, modules, or committed usage tier.',
            example: 'Dropping from 100 Ubuntu Pro servers to 60 servers during infrastructure consolidation.'
          },
          {
            term: 'Voluntary vs. Involuntary Churn',
            definition: 'Voluntary churn is a conscious decision to cancel; involuntary churn happens unintentionally due to failed credit cards or expired POs.',
            example: 'Automated dunning workflows eliminate most involuntary churn without touching a CSM queue.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Root-Cause Literacy',
            kind: 'jd-insight',
            body: 'Senior CS roles at Camunda and Canonical love candidates who bring structured post-mortem memos that connect technical defects directly to ARR retention impact.'
          }
        ]
      },
      {
        id: 'w4-l3',
        title: 'Running the At-Risk Get-Well Plan',
        readTime: '12 min',
        summary: 'Execute a disciplined 30-day rescue sprint for Red accounts with executive alignment, verifiable milestones, and clear go/no-go checkpoints.',
        sections: [
          {
            heading: 'Inside a Real Get-Well Plan',
            paragraphs: [
              'When an account turns Red, hope is not a strategy — and sending cheerful product newsletters only irritates frustrated executives. Activate a formal Get-Well Plan owned internally by the CSM, CS Lead, Support Lead, and Account Executive with a single shared goal: restore trust and prove measurable progress inside 30 days.'
            ],
            steps: [
              { title: '1. Internal War Room (Day 1)', detail: 'Review tickets, usage drop, champion feedback, and renewal window. Assign one executive sponsor from your side.' },
              { title: '2. Honest Alignment Call (Days 2–4)', detail: 'Acknowledge the gap directly without excuses. Ask: "If we solve X and Y in 30 days, does this earn your renewal confidence?"' },
              { title: '3. Weekly Visible Progress (Weeks 1–4)', detail: 'Ship tangible fixes (bug patch, re-training, architecture review) and recap in writing every Friday.' },
              { title: '4. Go / Salvage / Exit Decision (Day 30)', detail: 'Measure whether adoption and sentiment rebounded. If not, negotiate a clean scoped downgrade or documented exit.' }
            ]
          }
        ],
        keyTakeaways: [
          'Verify upfront whether fixing the technical gap actually changes the renewal decision — don’t pour heroics into an already-signed competitor exit.',
          'Bring an executive sponsor from your company to match the seniority of the customer’s frustration.'
        ],
        terms: [
          {
            term: 'Get-Well Plan',
            definition: 'A time-boxed 30–60 day recovery plan with explicit technical fixes, owners, and measurable exit criteria for an at-risk account.',
            example: 'Resolving 2 kernel patch bugs, running a fresh sysadmin workshop, and confirming weekly check-ins with the VP of Infra.'
          },
          {
            term: 'Executive Sponsor',
            definition: 'A senior leader (VP/Director) on the vendor side paired with an enterprise customer executive to clear escalations and reinforce strategic commitment.',
            example: 'Assigning your VP of Support Engineering to co-sign a P1 recovery milestone plan.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Don’t Discount Your Way Out of Broken Value',
            kind: 'warning',
            body: 'Offering a 30% discount to save a broken deployment only delays churn by 12 months while teaching customers to manufacture urgency.'
          }
        ]
      },
      {
        id: 'w4-l4',
        title: 'Leading Indicators for Technical & Open-Core Products',
        readTime: '10 min',
        summary: 'Identify subtle technical distress signals unique to developer, DevOps, and infrastructure products before commercial alarms ever sound.',
        sections: [
          {
            heading: 'What Technical Distress Looks Like in Telemetry',
            paragraphs: [
              'In developer and enterprise Linux products like PostHog, Camunda, and Canonical Ubuntu Pro, executives rarely log into a UI dashboard daily. You must instrument headless telemetry signals — API errors, license token heartbeats, failed security patches, and ticket severity trends.'
            ],
            bullets: [
              'Declining active license tokens (e.g., servers decommissioning without replacements registered).',
              'Spike in 429 rate-limit or 401 auth errors after an internal CI/CD release.',
              'Zero engagement with critical CVE security advisories or ESM patch updates.',
              'Sudden burst of "export all data" or "delete API key" calls.'
            ]
          }
        ],
        keyTakeaways: [
          'For infrastructure/API SaaS, UI login counts mislead — track API calls, active hosts, and CVE patch rates instead.',
          'Export spikes are one of the highest-confidence stealth churn indicators.'
        ],
        terms: [
          {
            term: 'Headless Telemetry',
            definition: 'Usage data emitted by APIs, SDKs, agents, or server hosts rather than human clicks in a graphical web interface.',
            example: 'Tracking active Ubuntu Pro ESM-attached nodes instead of web portal logins.'
          },
          {
            term: 'CVE',
            definition: 'Common Vulnerabilities and Exposures — publicly cataloged cybersecurity flaws that enterprise infrastructure products like Ubuntu Pro patch rapidly.',
            example: 'A sudden failure to apply a High-severity OpenSSL CVE patch across production nodes signals operational drift.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Respect Engineer Time',
            kind: 'field-tip',
            body: 'Send engineers a reproducible log ID, exact timestamp, and curl command — never a generic "your health score dipped yellow."'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w4',
      company: 'Canonical',
      roleTitle: 'Customer Success Manager (Enterprise Ubuntu Pro)',
      title: 'Catching a Silent "Watermelon" Infrastructure Account Before Renewal',
      difficulty: 'Advanced',
      businessModel: 'Enterprise open-source infrastructure (Ubuntu Pro subscriptions covering Extended Security Maintenance, FIPS compliance, Livepatch, and enterprise kernel support across hybrid clouds).',
      scenario: [
        'Meridian Health Systems runs 1,200 Ubuntu servers under an annual $165,000 Ubuntu Pro subscription renewing in 95 days. In your CRM, the account glows Green (88/100) because invoices are paid on time and only 4 tickets were filed this year.',
        'While preparing your renewal audit, you spot two silent anomalies: only 410 of 1,200 licensed servers still have active Livepatch/ESM heartbeats (down from 1,150 six months ago), and their Director of Platform Engineering was replaced four months ago by a former Red Hat Enterprise Linux (RHEL) architect.'
      ],
      metrics: [
        { label: 'Annual Subscription', value: '$165,000', note: '1,200 server entitlements' },
        { label: 'Active Telemetry Nodes', value: '410 / 1,200', note: '66% unattached/drifting' },
        { label: 'CRM Health Score', value: '88 (Green)', note: 'False positive — watermelon' },
        { label: 'Days to Renewal', value: '95 Days', note: 'Procurement cycle = 60 days' }
      ],
      stakeholders: [
        { name: 'Derek O’Brien', role: 'New Director of Platform Eng', priority: 'Standardize fleet tooling; knows RHEL deeply', sentiment: 'Unengaged / Bias to migrate' },
        { name: 'Sonia Verma', role: 'CISO / Compliance Lead', priority: 'Continuous FIPS 140-3 & HIPAA CVE coverage', sentiment: 'Risk-averse' },
        { name: 'Luis Morales', role: 'Sr. SRE (Original Admin)', priority: 'Zero downtime & minimal manual patching', sentiment: 'Stretched thin' }
      ],
      jdSkillsTested: [
        'Identifying watermelon accounts with headless telemetry',
        'Correcting flawed CRM health scoring models',
        'Building an executive value story tied to security/compliance',
        'Navigating competitive displacement (RHEL vs. Ubuntu Pro)'
      ],
      questions: [
        'Why did the current CRM health score return 88 (Green), and how would you redesign its weights to catch accounts like Meridian earlier?',
        'How do you frame outreach to Sonia (CISO) and Derek (Platform Director) around the 790 unattached hosts without triggering defensiveness?',
        'Build a concrete 30-day Get-Well Plan targeting both technical attachment and competitive defense against RHEL.'
      ],
      idealApproach: [
        'Immediately flag the account Red Override internally (new competing-background exec + 66% telemetry drop inside 100 days of renewal).',
        'Audit why the 790 hosts lost heartbeat (cloud autoscaling images missing cloud-init auto-attach scripts vs. actual migration to RHEL).',
        'Lead with compliance protection for Sonia: unattached nodes mean active HIPAA/FIPS exposure windows. Offer a joint SRE Livepatch workshop to restore 100% fleet coverage within 2 weeks.'
      ]
    },
    assignment: {
      id: 'assign-w4',
      title: 'Weighted Health Score Spec & 30-Day Get-Well Plan',
      deliverableType: 'Portfolio Framework + Action Plan',
      estimatedTime: '75 min',
      brief: 'Design a production-ready Customer Health Score model tailored to infrastructure/developer SaaS (fixing Meridian’s watermelon blind spot) and draft the 30-day Get-Well Plan.',
      requirements: [
        'Include exact metric definitions, percentage weights summing to 100%, and Green/Amber/Red thresholds.',
        'Specify at least 2 mandatory Red Override conditions.',
        'Write a week-by-week 30-day Get-Well Plan naming vendor/customer owners and competitive defense milestones.'
      ],
      rubric: [
        'Includes headless telemetry signals (not just UI logins/NPS)',
        'Weights clearly sum to 100% and distinguish leading vs. lagging signals',
        'Addresses both CISO compliance pain and new Platform Director bias',
        'Actionable enough for a VP of CS to execute immediately'
      ],
      template: `# Redesigned Health Score & 30-Day Get-Well Plan (Canonical / Meridian)

## 1. Health Score Model (100 Points Total)
| Signal Category | Weight | Metric | Red Threshold |
|---|---|---|---|
| Fleet Telemetry & Attachment | 35% | % paid hosts checking in | < 80% attached |
| Security & Support Health | 20% | Open P1/P2 + patch lag | Patch lag > 14 days |
| Executive & Champion Alignment | 25% | Champion tenure & exec touch | Unmet new exec > 30d |
| Commercial & Renewal Hygiene | 20% | Procurement status & ROI doc | No contact < 120d |

### Mandatory Red Overrides
1. Champion/Director replaced by executive without prior alignment meeting
2. Active host attachment drops >20% QoQ

## 2. 30-Day Get-Well Plan
- Week 1: Internal audit + SRE pairing call to inspect cloud-init attach scripts
- Week 2: Re-attach healthy hosts + brief CISO on FIPS/HIPAA exposure closure
- Week 3: Executive TCO comparison briefing with new Platform Director (Ubuntu Pro vs. RHEL migration cost)
- Week 4: Confirm renewal scope & 60-day procurement timeline`,
      portfolioTip: 'Screenshot or summarize your weighted model from the interactive Health Score Lab right inside this assignment!'
    }
  },
  {
    week: 5,
    title: 'Difficult Conversations & Change Management',
    shortTitle: 'Difficult Conversations & Change Management',
    subtitle: 'De-escalation, Hard Talks, Guiding Customers Through Change & Role Play',
    track: 'Core Skills',
    icon: 'alert',
    accentColor: 'border-t-amber-500',
    iconBg: 'bg-amber-50',
    iconText: 'text-amber-600',
    accentHex: '#d97706',
    primaryCompany: 'Teramind',
    lessons: [
      {
        id: 'w5-l1',
        title: 'De-Escalation Frameworks for High-Stakes Outages & Mistakes',
        readTime: '11 min',
        summary: 'Stay calm under fire, absorb frustration without getting defensive, and turn service failures into durable credibility using the LARA + Blameless Recovery method.',
        sections: [
          {
            heading: 'Why Customers Escalate Emotionally',
            paragraphs: [
              'When an angry VP of IT slams your product on a Zoom call, they are rarely attacking you personally — they are terrified of looking incompetent in front of their CEO, board, or union/employees. De-escalation works only when you lower emotional temperature BEFORE presenting technical root causes.'
            ],
            steps: [
              { title: 'L — Listen Without Interrupting', detail: 'Let them finish completely. Take visible notes so they know details are landing.' },
              { title: 'A — Acknowledge the Real Business Impact', detail: 'Skip weak lines like "sorry you feel that way." Say: "Missing Monday’s compliance audit report put unfair pressure on your team — I own getting this straight."' },
              { title: 'R — Respond With Facts & Ownership', detail: 'Share exactly what is known, what is still being investigated, and when the next timestamped update arrives.' },
              { title: 'A — Agree on Next Milestone', detail: 'Confirm concrete recovery checkpoints and follow up with a concise written summary inside 30 minutes.' }
            ]
          }
        ],
        keyTakeaways: [
          'Never defend your internal team or blame "Engineering" during a customer escalation — speak as one unified company.',
          'Specific update timestamps ("next update at 2:00 PM ET") calm executives more than vague promises like "ASAP."'
        ],
        terms: [
          {
            term: 'Blameless Post-Mortem',
            definition: 'A written incident review detailing timeline, root technical cause, customer impact, and preventive engineering safeguards without blaming individuals.',
            example: 'Sharing an RCA document within 72 hours of a P1 outage explaining why an agent update broke Windows telemetry.'
          },
          {
            term: 'RCA',
            definition: 'Root Cause Analysis — the verified underlying technical trigger behind an outage or regression, distinct from surface symptoms.',
            example: 'Symptom: blank dashboard. Root cause: expired OAuth signing key rotating early.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Tone Shifts Everything',
            kind: 'field-tip',
            body: 'Lower your speaking pace and vocal pitch slightly when someone vents loudly. Mirroring urgency calms faster when you sound steady, prepared, and unhurried.'
          }
        ]
      },
      {
        id: 'w5-l2',
        title: 'Having Hard Commercial & Accountability Talks',
        readTime: '11 min',
        summary: 'Deliver price increases, deprecation notices, missed customer commitments, and scope boundaries cleanly using the SBI + Radical Candor structure.',
        sections: [
          {
            heading: 'Delivering Unpopular News Cleanly',
            paragraphs: [
              'Burying a 12% renewal uplift or feature sunset inside paragraph four of a cheerful newsletter destroys years of trust. Deliver hard news upfront in the first two sentences, explain the honest rationale, and hand the customer clear options with generous lead time.'
            ],
            codeBlock: {
              label: 'Script: Feature Deprecation / Price Uplift Conversation',
              language: 'text',
              content: `"I want to flag an upcoming change directly so your team has full runway to plan. Effective [Date — 90+ days out], we are retiring [Legacy Agent v2] in favor of [v4]. Because your environment still runs 180 endpoints on v2, continuing past [Date] stops compliance logging. Here is our recommended migration path with zero downtime — let's lock a 20-minute window with your sysadmin next week to stage a pilot group of 10 machines first."`
            }
          }
        ],
        keyTakeaways: [
          'Lead with the headline in the first 30 seconds — never warm up with 10 minutes of small talk before bad news.',
          'Always attach lead time and concrete migration options.'
        ],
        terms: [
          {
            term: 'End-of-Life (EOL)',
            definition: 'The scheduled date when a vendor stops supporting, patching, or maintaining an older software version or feature.',
            example: 'Giving enterprise admins 6–12 months notice before EOL on an on-prem agent version.'
          },
          {
            term: 'Price Uplift',
            definition: 'A contractual percentage increase applied at renewal to reflect inflation, added product capabilities, or tiered usage.',
            example: 'An agreed 5% annual renewal cap protects enterprise predictability vs. surprise 20% spikes.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Don’t Apologize for Valid Policy',
            kind: 'warning',
            body: 'Show genuine empathy for disruption, but avoid apologizing nervously for legitimate security updates or contractual terms — it invites endless pushback.'
          }
        ]
      },
      {
        id: 'w5-l3',
        title: 'Guiding Customers Through Organizational Change (ADKAR)',
        readTime: '12 min',
        summary: 'Solve human resistance when rolling out sensitive software (like DLP, monitoring, AI automation, or new CRM processes) using the ADKAR change framework.',
        sections: [
          {
            heading: 'Why Technically Perfect Rollouts Still Fail',
            paragraphs: [
              'Even flawless deployments collapse when end users feel blindsided, surveilled, or resentful. Whether deploying Teramind DLP policies or changing how HubSpot reps log opportunities, technical CSMs must coach champions on the human change rollout alongside the IT deployment.'
            ],
            table: {
              headers: ['ADKAR Stage', 'Customer Risk Signal', 'CSM Enablement Move'],
              rows: [
                ['Awareness', 'Staff ask "Why are we adding this spyware / extra step?"', 'Co-write a transparent launch FAQ anchored to compliance/security'],
                ['Desire', 'Managers quietly undermine adoption in team huddles', 'Show each manager one direct benefit (faster triage, fewer false alerts)'],
                ['Knowledge', 'Admins misconfigure rules, flooding Slack with false positives', 'Run staging shadow-mode tests before enforcing live alerts'],
                ['Ability', 'Users struggle with day-to-day workflows', 'Host 20-minute hands-on office hours for week-1 power users'],
                ['Reinforcement', 'Adoption fades 30 days post-launch', 'Share monthly summary wins with leadership & celebrate clean hygiene']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Technical rollout without human change management breeds workarounds and shadow IT.',
          'Always pilot sensitive monitoring/security policies in silent "audit/shadow mode" before turning on user-facing blocks.'
        ],
        terms: [
          {
            term: 'ADKAR',
            definition: 'A practical five-step change management framework: Awareness, Desire, Knowledge, Ability, and Reinforcement.',
            example: 'Using ADKAR to turn skeptical regional managers into allies ahead of a Teramind insider-threat rollout.'
          },
          {
            term: 'Shadow Mode (Monitor-Only)',
            definition: 'Deploying security or DLP policies silently to log detections and tune false positives before actively blocking user actions.',
            example: 'Running USB-block rules in shadow mode for 14 days so legitimate engineering backups don’t get halted on Day 1.'
          },
          {
            term: 'DLP',
            definition: 'Data Loss Prevention — software rules that detect, monitor, or block sensitive data (PII, source code, SSNs) from leaving corporate devices.',
            example: 'Teramind alerts SecOps when an offboarding employee exports bulk customer CSVs to personal cloud storage.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Teramind & Security SaaS',
            kind: 'jd-insight',
            body: 'In security and workforce analytics CS interviews, expect questions on balancing strict CISO controls with employee privacy, GDPR works councils, and false-positive fatigue.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w5',
      company: 'Teramind',
      roleTitle: 'Technical Customer Success Manager (Enterprise Security & DLP)',
      title: 'Calming Employee Backlash & False-Positive Chaos During a DLP Rollout',
      difficulty: 'Advanced',
      businessModel: 'Employee monitoring, insider threat detection, and Data Loss Prevention (DLP) offered via Cloud SaaS and On-Premises/Private Cloud deployments for regulated enterprises.',
      scenario: [
        'Kestrel BioLabs (850 employees across US and Germany) purchased Teramind ($112,000 ARR) to protect proprietary clinical trial datasets after an insider leak scare.',
        'Without running shadow mode, their IT Director pushed aggressive screenshot recording and clipboard-blocking rules live to all 850 machines Monday morning. By Tuesday noon, researchers couldn’t copy lab identifiers into authorized tools, German HR raised urgent GDPR works council objections, and the COO just requested an emergency escalation call saying: "Pull this agent off every laptop by 5 PM or we cancel."'
      ],
      metrics: [
        { label: 'Annual Contract', value: '$112,000', note: '850 endpoints (US + DE)' },
        { label: 'False-Positive Alerts', value: '1,940 / day', note: 'Triggered by lab ID patterns' },
        { label: 'Escalation Severity', value: 'Exec P1', note: 'COO threatens termination' },
        { label: 'EU Endpoints Impacted', value: '240', note: 'GDPR Works Council review' }
      ],
      stakeholders: [
        { name: 'Sandra Alvarez', role: 'COO', priority: 'Restore researcher productivity immediately & stop employee revolt', sentiment: 'Furious' },
        { name: 'Henrik Weiss', role: 'EU Data Protection Officer (DE)', priority: 'Immediate halt of screen recording in Germany pending GDPR sign-off', sentiment: 'Hostile / Legal' },
        { name: 'Kyle Bennett', role: 'IT Security Director (Buyer)', priority: 'Keep clinical IP protected without losing his internal reputation', sentiment: 'Panicked' }
      ],
      jdSkillsTested: [
        'Executive de-escalation under live cancellation threats',
        'DLP policy tuning & shadow-mode rollback discipline',
        'GDPR / EU privacy nuance in enterprise deployments',
        'ADKAR change management recovery communication'
      ],
      questions: [
        'What immediate technical actions do you propose on the 5 PM call to stop the bleeding WITHOUT abandoning security protection?',
        'How do you address Henrik’s German GDPR works council objection honestly and accurately?',
        'Outline the 14-day ADKAR recovery roadmap to restore researcher trust and rebuild Kyle’s credibility.'
      ],
      idealApproach: [
        'Start by recommending an immediate rollback of intrusive blocking & screen recording rules — switching US clinical folders to quiet DLP audit/shadow mode and pausing monitoring on German endpoints until Works Council review clears.',
        'Fix the root false-positive spike by whitelisting authorized lab applications and narrowing regex rules to verified IP patterns.',
        'Deliver a co-written internal communication memo focusing strictly on clinical data security (not micromanagement), restoring executive confidence.'
      ]
    },
    rolePlay: {
      id: 'rp-w5',
      title: 'Emergency Call: COO Threatens Full Cancellation',
      company: 'Teramind',
      persona: 'Sandra Alvarez, COO at Kestrel BioLabs',
      objective: 'De-escalate executive anger, neutralize the productivity & GDPR crisis cleanly, and earn a structured 14-day recovery window.',
      brief: 'It is 3:00 PM Tuesday. Scientists are locked out of copy-pasting lab IDs, German HR is threatening legal escalation, and Sandra opens the Zoom sharply.',
      steps: [
        {
          id: 'rp5-s1',
          speaker: 'Sandra Alvarez',
          role: 'COO',
          message: 'My head scientists lost half a day of lab work because your tool blocked basic copy-paste, and our German council is sending legal letters over screen recording. Tell me why I shouldn’t tell IT to uninstall Teramind across all 850 laptops before 5 PM.',
          contextHint: 'Do not blame Kyle (your IT buyer) and do not defend default rules. Own the impact first and propose an instant relief switch.',
          choices: [
            {
              label: 'Defend the software and blame Kyle’s configuration',
              quality: 'weak',
              responsePreview: 'Teramind only did what Kyle’s security team turned on. If they had followed our deployment docs, this wouldn’t have happened.',
              feedback: 'Throwing your internal champion under the bus destroys trust with both Sandra and Kyle instantly.',
              customerReaction: 'I don’t care whose checklist broke — I’m paying you $112k. Pull the agent off tonight.'
            },
            {
              label: 'Acknowledge impact + propose instant shadow-mode & DE pause',
              quality: 'strong',
              responsePreview: 'Stopping lab science and triggering a works council issue is completely unacceptable — you shouldn’t be dealing with this. We don’t need a chaotic uninstall to restore productivity immediately. In the next 30 minutes we can switch US endpoints to quiet shadow-mode (zero copy-paste blocks, zero researcher disruption) and pause screen recording across all 240 German hosts pending your DPO’s formal review. Can we execute that right now and review a tuned plan in 48 hours?',
              feedback: 'Masterful de-escalation: owns business impact, neutralizes legal and operational pain inside 30 minutes, and protects the relationship without defensive excuses.',
              customerReaction: 'Wait — you can stop the blocks and pause German recording in 30 minutes without ripping everything out? Okay. Do that first, then tell me how we avoid repeating this.'
            },
            {
              label: 'Offer a 2-month billing credit immediately',
              quality: 'acceptable',
              responsePreview: 'I’m very sorry — let’s credit two months of your contract while our team researches the bug.',
              feedback: 'Offering money before stopping the live productivity outage misses the executive’s real crisis.',
              customerReaction: 'Keep the credit — unlock my researchers’ laptops and fix Germany right now.'
            }
          ]
        },
        {
          id: 'rp5-s2',
          speaker: 'Sandra Alvarez',
          role: 'COO',
          message: 'Good. Blocks are off and Germany is paused. Now tell me honestly — why should my leadership trust rolling this back out to scientists next month?',
          contextHint: 'Anchor trust in verifiable technical safeguards (whitelisting, shadow-mode baseline) plus transparent human change management.',
          choices: [
            {
              label: 'Present a 14-day tuned pilot & GDPR-safe plan',
              quality: 'strong',
              responsePreview: 'Because we won’t flip a global switch again. Over the next 14 days we’ll whitelist your authorized lab tools so false positives drop below 1%, validate data-only policies strictly inside a 25-person pilot, and give Henrik’s DPO team our exact EU privacy configuration package for written sign-off before Germany re-enables.',
              feedback: 'Specific, verifiable, low-risk, and shows deep mastery of both DLP tuning and ADKAR change management.',
              customerReaction: 'That sounds disciplined. Send me that 1-page plan by 5 PM and loop Henrik in tomorrow morning.'
            },
            {
              label: 'Reassure her the product is used by Fortune 500s',
              quality: 'weak',
              responsePreview: 'Hundreds of huge companies use Teramind every day with zero trouble — I’m confident your team will get used to it.',
              feedback: 'Generic social proof feels dismissive right after a real customer failure.',
              customerReaction: 'Other companies don’t run my clinical trials. Give me an actual plan.'
            }
          ]
        }
      ],
      debriefPoints: [
        'Never throw your internal customer champion under the bus during an executive escalation.',
        'Provide an immediate operational relief valve (rollback / shadow mode) before debating renewal or credits.',
        'Pair technical safeguards (regex tuning, whitelisting) with transparent stakeholder communication.'
      ]
    },
    assignment: {
      id: 'assign-w5',
      title: 'Incident Recovery Memo & ADKAR Rollout Guide',
      deliverableType: 'Portfolio Crisis Memo',
      estimatedTime: '60 min',
      brief: 'Draft the executive 1-page follow-up memo sent to Sandra Alvarez, Henrik Weiss, and Kyle Bennett two hours after the emergency escalation call.',
      requirements: [
        'Include exact immediate actions completed (US shadow-mode switch, DE recording pause).',
        'Provide a clean 14-day technical tuning & false-positive reduction plan.',
        'Include a sample 150-word employee-facing transparency email that lowers anxiety around security monitoring.'
      ],
      rubric: [
        'Zero defensiveness or blame-shifting language',
        'Addresses EU GDPR / works council governance realistically',
        'Actionable milestones with realistic owner roles',
        'Clear, empathetic executive tone'
      ],
      template: `# Executive Recovery Memo: Kestrel BioLabs × Teramind

## Immediate Containment Completed
- US Endpoints (610): Copy-paste blocks disabled; switched to non-disruptive shadow monitoring
- German Endpoints (240): Screen recording & endpoint tracking paused pending DPO review

## 14-Day Tuned Recovery Plan
1. Days 1–3: Whitelist approved clinical lab software & tune regex rules (Target: <1% false positives)
2. Days 4–7: Deliver GDPR/DPA privacy configuration pack to Henrik Weiss
3. Days 8–14: 25-user pilot verifying clinical IP protection with zero workflow friction

## Draft Employee Transparency Note (150 words)
...`,
      portfolioTip: 'Highlight this artifact if interviewing for cybersecurity, compliance, HR-tech, or regulated enterprise CS roles.'
    }
  },
  {
    week: 6,
    title: 'Renewals & Expansion',
    shortTitle: 'Renewals & Expansion',
    subtitle: 'Renewal Motion, Negotiation, Identifying Opportunities & Setting Up for Success',
    track: 'Growth',
    icon: 'trending',
    accentColor: 'border-t-emerald-500',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-600',
    accentHex: '#059669',
    primaryCompany: 'HubSpot',
    lessons: [
      {
        id: 'w6-l1',
        title: 'The Proactive 120-Day Renewal Motion',
        readTime: '12 min',
        summary: 'Stop scrambling on Day -15 with unsigned order forms. Build a repeatable T-120 to T-0 renewal timeline that locks procurement, legal, and value proof early.',
        sections: [
          {
            heading: 'Why Renewals Are Won 120 Days Early',
            paragraphs: [
              'If your first renewal email goes out 30 days before contract end, you have already lost negotiating leverage. Enterprise procurement, security questionnaire renewals, and budget sign-offs frequently take 60–90 days. Work backward systematically.'
            ],
            table: {
              headers: ['Window', 'Objective', 'Key Output'],
              rows: [
                ['T-120 Days', 'Health, usage & stakeholder audit', 'Verify Economic Buyer + ROI data'],
                ['T-90 Days', 'Value Review & Renewal Preview', 'Share Impact Brief + multi-year/expansion options'],
                ['T-60 Days', 'Commercial alignment & paper process', 'Draft Order Form + InfoSec/Procurement kickoff'],
                ['T-30 Days', 'Signature tracking & escalation gate', 'Signed PO/DocuSign; flag Finance risks immediately']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Never ask "Are you renewing?" — present an earned Value Summary and confirm the paperwork timeline.',
          'Discover the customer’s exact AP/Procurement steps (PO required? Legal redlines? Net-30 vs. Net-60?) at T-90.'
        ],
        terms: [
          {
            term: 'Paper Process',
            definition: 'The sequence of legal, security, procurement, and finance approvals required to turn a verbal "yes" into a signed, payable contract.',
            example: 'A verbal renewal yes in November still slips into January if Vendor Risk Review takes 5 weeks.'
          },
          {
            term: 'Auto-Renewal Clause',
            definition: 'Contract language automatically extending a subscription unless written notice is provided by a set window (e.g., 30 or 60 days prior).',
            example: 'Never rely on auto-renewal as a surprise trap — transparent reminders protect long-term trust.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Track Notice Windows',
            kind: 'field-tip',
            body: 'Know every account’s opt-out notice date 30 days BEFORE that notice deadline passes — not just the final contract expiration date.'
          }
        ]
      },
      {
        id: 'w6-l2',
        title: 'Spotting Organic Expansion Opportunities',
        readTime: '11 min',
        summary: 'Identify natural upsell, cross-sell, and multi-year expansion triggers without sounding like a pushy salesperson.',
        sections: [
          {
            heading: 'Four Signal-Backed Expansion Motions',
            paragraphs: [
              'Great CSMs never pitch features a customer does not need. They listen for operational friction that naturally maps to higher seats, usage tiers, or adjacent modules — and frame the expansion strictly around solving that pain.'
            ],
            bullets: [
              'Capacity Trigger: Account hits 85%+ of licensed seats, API quotas, or tracked event volume.',
              'Adjacent Team Trigger: Marketing sees Sales winning and asks for shared reporting or Service Hub ticketing.',
              'Technical Maturity Trigger: Customer asks for SSO/SAML, audit logs, custom RBAC, or SOC 2/HIPAA add-ons.',
              'M&A / Growth Trigger: Customer raises Series C or acquires a subsidiary needing consolidated governance.'
            ]
          }
        ],
        keyTakeaways: [
          'Expand on verified value: prove Module A succeeded before proposing Module B.',
          'Always distinguish Upsell (more of the same) vs. Cross-Sell (new module/product line).'
        ],
        terms: [
          {
            term: 'Upsell vs. Cross-Sell',
            definition: 'Upsell increases capacity/tier of an existing product (e.g., 50 → 100 seats or Pro → Enterprise); Cross-sell adds a new product module (e.g., adding Feature Flags to Product Analytics).',
            example: 'PostHog accounts frequently start on Analytics and cross-sell Session Replay and Surveys.'
          },
          {
            term: 'Give-Get',
            definition: 'A negotiation discipline ensuring every commercial concession (discount, extended terms) is traded for measurable customer value (multi-year term, case study, upfront payment).',
            example: 'Giving an 8% price break ONLY in exchange for a 2-year commitment and annual prepay.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: NRR Ownership',
            kind: 'jd-insight',
            body: 'Modern SaaS JDs increasingly give CSMs either direct expansion quota or Expansion Qualified Lead (EQL) targets to lift Net Revenue Retention above 115%.'
          }
        ]
      },
      {
        id: 'w6-l3',
        title: 'Negotiating Renewals With Commercial Backbone',
        readTime: '11 min',
        summary: 'Hold price integrity against "give us 20% off" procurement pushes using Give-Get trades, multi-year locks, and CFO-ready ROI proof.',
        sections: [
          {
            heading: 'Handling Procurement Pushback Gracefully',
            paragraphs: [
              'Procurement teams are literally compensated to ask for a 15–25% discount even when the internal team loves your software. Do not fold immediately. Ask clarifying questions to understand whether the push is real budget compression or routine negotiation, then trade concessions strictly with Give-Gets.'
            ],
            table: {
              headers: ['Customer Request ("Ask")', 'Smart Vendor Counter ("Give-Get")'],
              rows: [
                ['"Cut our renewal by 15%."', '"We can lock flat pricing with a 10% loyalty rate IF we move to a 24-month commitment."'],
                ['"Wait until Q2 to add 25 seats."', '"Buy the 25 seats co-termed now with ramp pricing starting Month 4."'],
                ['"Move from annual to quarterly billing."', '"We can hold annual rates for upfront prepay; quarterly adds a standard 5% admin fee."']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Never give an unreciprocated discount — every concession needs a strategic Get.',
          'Offer multi-year contracts and ramp deals to solve tight year-one cash flow without lowering unit price.'
        ],
        terms: [
          {
            term: 'Co-Term',
            definition: 'Aligning newly purchased seats or modules so their end date matches the customer’s existing main contract renewal date.',
            example: 'Adding 15 seats halfway through a year prorated to end alongside the core June 30 renewal.'
          },
          {
            term: 'Ramp Deal',
            definition: 'A multi-year contract structure where seat count or annual fee steps up over time to match planned rollout phases.',
            example: 'Year 1: $60k (50 seats), Year 2: $95k (100 seats) once Phase 2 launches globally.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Protect List Rate',
            kind: 'field-tip',
            body: 'Preserving your per-unit list price on paper matters for future expansions and company valuation — use free onboarding hours or ramp months before slashing unit price.'
          }
        ]
      },
      {
        id: 'w6-l4',
        title: 'Setting Yourself Up for Success as a Top-1% Performer',
        readTime: '10 min',
        summary: 'Build daily operating habits — time blocking, crisp CRM hygiene, book reviews, and personal career leverage — that compound across quarters.',
        sections: [
          {
            heading: 'Operating Rhythm of Elite CSMs',
            paragraphs: [
              'Average CSMs spend 80% of their week reacting to Slack pings and calendar invitations. Top-performing CSMs run a tight weekly operating system protecting deep work blocks for renewal prep, technical learning, and proactive executive outreach.'
            ],
            bullets: [
              'Monday 30-min Book Triage: Scan every Red/Amber account and every T-120 renewal.',
              'CRM Hygiene in Real Time: Capture next steps, exec sentiment, and technical blockers right after every call — future-you forgets in 48 hours.',
              'Build a Personal Proof Folder: Save customer praise quotes, saved-account stories, and NRR numbers every quarter for promotions and interviews.'
            ]
          }
        ],
        keyTakeaways: [
          'Batch reactive email/Slack into predictable windows so strategic renewal prep never gets squeezed out.',
          'Keep a running "Brag Doc" of quantified retention wins, technical saves, and expansion ARR.'
        ],
        terms: [
          {
            term: 'Book of Business (BoB)',
            definition: 'The total portfolio of customer accounts and aggregate ARR assigned to an individual CSM.',
            example: 'Managing a $2.2M BoB across 28 Mid-Market SaaS accounts.'
          },
          {
            term: 'Brag Doc',
            definition: 'A private running log tracking quantified wins, customer saves, technical projects, and leadership impact.',
            example: 'Referencing exact numbers during annual comp reviews or Senior CSM interviews.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Forecast Honestly',
            kind: 'playbook',
            body: 'Executives trust CSMs who call a churn risk at T-120 even if it hurts — never sandbag red accounts until the last week of the quarter.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w6',
      company: 'HubSpot',
      roleTitle: 'Senior Customer Success Manager (Growth & Expansion)',
      title: 'Defending a $96k Renewal & Pitching Service Hub During a Budget Squeeze',
      difficulty: 'Intermediate',
      businessModel: 'Multi-hub CRM platform where Net Revenue Retention hinges on expanding healthy single-hub customers into interconnected Marketing, Sales, and Service workflows.',
      scenario: [
        'Velvet Retail Group pays $96,000 ARR for HubSpot Marketing & Sales Hub (renewal in 105 days). Adoption is strong — sales velocity rose 19% and MQL-to-SQL conversion jumped 24%.',
        'Two complications hit simultaneously: Velvet’s CFO just mandated a 10% software cost cut across every department, AND their Head of Support privately told you their Zendesk contract also renews in 90 days and agents hate copying order history between Zendesk and HubSpot.'
      ],
      metrics: [
        { label: 'Current ARR', value: '$96,000', note: 'Marketing + Sales Hub' },
        { label: 'CFO Target', value: '-10% spend', note: 'Mandated vendor trim' },
        { label: 'Competitor Spend', value: '$38,000/yr', note: 'Standalone Zendesk contract' },
        { label: 'Verified ROI', value: '+24% MQL→SQL', note: '19% faster deal cycle' }
      ],
      stakeholders: [
        { name: 'Rachel Moore', role: 'CFO', priority: 'Show net total-software savings across the company', sentiment: 'Cost-focused' },
        { name: 'Tariq Hassan', role: 'VP of Sales', priority: 'Refuses to lose Sales Hub velocity gains', sentiment: 'Champion' },
        { name: 'Nina Kowalski', role: 'Head of Support', priority: 'Eliminate copy-pasting between Zendesk and CRM', sentiment: 'Open to consolidate' }
      ],
      jdSkillsTested: [
        'Reframing vendor consolidation as CFO-friendly savings',
        'Applying Give-Get negotiation discipline',
        'Quantifying cross-sell ROI without pushiness',
        'Running a T-105 renewal + expansion partnership with AE'
      ],
      questions: [
        'How can adding Service Hub ($32k/yr) actually HELP the CFO hit their cost-reduction mandate?',
        'Structure a clean 2-year Give-Get proposal comparing flat renewal vs. consolidation package.',
        'How do you coordinate with the Account Executive so Velvet experiences one unified team instead of double-pitching?'
      ],
      idealApproach: [
        'Reframe from "spending more with HubSpot" to "retiring $38k of duplicate Zendesk licenses + integration waste": total software footprint drops from $134k ($96k+$38k) down to ~$118k (saving $16k net — 12% savings for the CFO!).',
        'Use a 24-month Give-Get commit to lock a bundle rate while co-terming Service Hub seamlessly and including free migration consulting.',
        'Run a quick joint technical discovery validating Zendesk-to-Service-Hub feature parity (SLAs, macros, API webhooks) so Nina feels zero regression risk.'
      ]
    },
    assignment: {
      id: 'assign-w6',
      title: 'Renewal & Consolidation Expansion Proposal (T-105)',
      deliverableType: 'Portfolio Commercial Memo',
      estimatedTime: '60 min',
      brief: 'Write a 1-page CFO-ready Renewal & Consolidation Proposal for Velvet Retail Group comparing Option A (Status Quo Renewal) vs. Option B (2-Year Multi-Hub Consolidation).',
      requirements: [
        'Show side-by-side Total Cost of Ownership (TCO) math comparing current $134k spend vs. consolidated offer.',
        'Explicitly document the Give-Get trade terms (discount strictly tied to 2-year term + consolidation).',
        'Include a 90-day implementation & paper-process calendar ending before expiration.'
      ],
      rubric: [
        'Accurate net-savings math a CFO can verify in 15 seconds',
        'Addresses technical parity risk with Zendesk migration',
        'Zero unreciprocated discounting',
        'Clear AE + CSM collaboration model'
      ],
      template: `# Executive Renewal & Consolidation Proposal: Velvet Retail × HubSpot

## Verified Value Delivered (Past 12 Months)
- +24% MQL-to-SQL conversion lift
- 19% reduction in average sales cycle duration

## Side-by-Side Total Cost Comparison
| Option | HubSpot | Legacy Support Tool | Total Annual Spend | Net Savings |
|---|---|---|---|---|
| Current Split Stack | $96,000 | $38,000 | $134,000 | — |
| Option A: 1-Yr Flat Renewal | $96,000 | $38,000 | $134,000 | $0 |
| Option B: 2-Yr Consolidated | $118,000 | $0 (Retired) | $118,000 | $16,000 (12%) |

## Give-Get Terms (Option B)
- Give: 12% bundle discount + guided data migration scope
- Get: 24-month commitment, annual prepay, and joint case study post-launch

## T-90 Paper Process Milestones
- T-90: Technical parity check with Nina Kowalski (Support)
- T-60: CFO approval & redlines
- T-30: Executed Order Form & Service Hub sandbox kickoff`,
      portfolioTip: 'CFOs buy net TCO savings and risk reduction — pair technical migration honesty with clean financial tables.'
    }
  }
];
