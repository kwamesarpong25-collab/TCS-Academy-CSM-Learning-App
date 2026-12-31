import { WeekModule } from '../types/course';

export const weeksPart3: WeekModule[] = [
  {
    week: 13,
    title: 'Technical Support & IT Fundamentals',
    shortTitle: 'Technical Support & IT Fundamentals',
    subtitle: 'Ticketing, OS Troubleshooting, PostgreSQL, Cloud Platforms, IT Security & Technical Communication',
    track: 'Technical',
    icon: 'lifebuoy',
    accentColor: 'border-t-cyan-500',
    iconBg: 'bg-cyan-50',
    iconText: 'text-cyan-600',
    accentHex: '#0896b2',
    primaryCompany: 'Canonical',
    lessons: [
      {
        id: 'w13-l1',
        title: 'Ticketing Mastery, SLAs, Triage & Escalation Tiers',
        readTime: '10 min',
        summary: 'Manage Tier-1 through Tier-3 ticket flows cleanly so urgent production issues escalate fast without flooding Engineering.',
        sections: [
          {
            heading: 'Priority Severity Definitions (P1–P4)',
            paragraphs: [
              'Every customer thinks their ticket is urgent. Objective severity definitions protect your support engineers from alert fatigue while guaranteeing real production outages get immediate response.'
            ],
            table: {
              headers: ['Severity', 'Impact Definition', 'Typical First Response SLA'],
              rows: [
                ['P1 — Critical', 'Complete production outage or active security breach', '15–60 min (24/7)'],
                ['P2 — High', 'Core feature broken with no reasonable workaround', '2–4 business hours'],
                ['P3 — Normal', 'Partial bug or minor workflow disruption w/ workaround', '1 business day'],
                ['P4 — Low', 'How-to question, cosmetic bug, or feature request', '2–3 business days']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Always separate Customer Emotion from Technical Severity — communicate warmly even while classifying a ticket accurately as P2 or P3.'
        ],
        terms: [
          {
            term: 'MTTR',
            definition: 'Mean Time to Resolution — average elapsed time from ticket creation until verified resolution.',
            example: 'Adding reproducible curl snippets cut Tier-2 MTTR from 18 hours to 4 hours.'
          },
          {
            term: 'FRT',
            definition: 'First Response Time — how fast a customer receives a meaningful human acknowledgment after opening a ticket.',
            example: 'Target FRT on P1 tickets at Canonical Enterprise is under 60 minutes.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: Canonical & Teramind',
            kind: 'jd-insight',
            body: 'Technical CS interviews frequently give you 4 mock tickets and ask you to prioritize them in order with justification.'
          }
        ]
      },
      {
        id: 'w13-l2',
        title: 'OS Troubleshooting: Linux, Windows & macOS Basics',
        readTime: '12 min',
        summary: 'Learn the everyday shell commands, log locations, permissions checks, and process diagnostics that unblock endpoint and server customers rapidly.',
        sections: [
          {
            heading: 'Essential Linux Diagnostic Commands for TCS',
            paragraphs: [
              'When an on-prem agent or Ubuntu Pro node misbehaves, knowing 8 fundamental read-only diagnostic commands lets you gather evidence in two minutes instead of guessing.'
            ],
            codeBlock: {
              label: 'Everyday Read-Only Linux Triage Commands',
              language: 'bash',
              content: `# Check running service status & recent logs
sudo systemctl status ua-timer.service
sudo journalctl -u ua-timer.service -n 50 --no-pager

# Check disk space, memory & top CPU processes
df -h
free -m
ps aux --sort=-%cpu | head -n 10

# Test DNS resolution & HTTPS endpoint connectivity
dig +short us.i.posthog.com
curl -Iv https://us.i.posthog.com/decide`
            }
          }
        ],
        keyTakeaways: [
          'Half of "software is frozen" escalations trace back to full disk (df -h), expired certs, DNS failure, or blocked outbound port 443.'
        ],
        terms: [
          {
            term: 'systemd / journalctl',
            definition: 'Standard Linux service manager and log viewer used on Ubuntu/Debian/RHEL to inspect background daemons and crash errors.',
            example: 'Running journalctl instantly shows why a monitoring agent restarted.'
          },
          {
            term: 'Firewall / Port 443',
            definition: 'Network rule allowing encrypted outbound HTTPS traffic; corporate proxies frequently block SaaS agent heartbeats until whitelisted.',
            example: 'Verifying curl -Iv proves whether traffic exits the customer’s firewall.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Always Run Read-Only First',
            kind: 'field-tip',
            body: 'Never ask a customer to run destructive commands (rm, chmod 777, restart prod) on a first call — inspect logs safely first.'
          }
        ]
      },
      {
        id: 'w13-l3',
        title: 'PostgreSQL & SQL Fluency for Customer Success',
        readTime: '13 min',
        summary: 'Query live adoption cohorts, churn flags, and product usage tables independently with clean SELECT, JOIN, GROUP BY, and CASE statements.',
        sections: [
          {
            heading: 'Why SQL Is the #1 Technical Multiplier for CSMs',
            paragraphs: [
              'CSMs who can write a 15-line SQL query stop waiting three days for Data Analysts just to pull "Which accounts >$50k dropped API calls by >25% over the last 30 days?"'
            ],
            codeBlock: {
              label: 'PostgreSQL Query: Spot High-Value Usage Drops',
              language: 'sql',
              content: `SELECT
  a.account_name,
  a.arr_usd,
  SUM(CASE WHEN e.event_date >= CURRENT_DATE - 30 THEN e.event_count ELSE 0 END) AS last_30d,
  SUM(CASE WHEN e.event_date < CURRENT_DATE - 30
            AND e.event_date >= CURRENT_DATE - 60 THEN e.event_count ELSE 0 END) AS prev_30d
FROM accounts a
JOIN daily_usage_events e ON e.account_id = a.id
WHERE a.status = 'active' AND a.arr_usd >= 40000
GROUP BY a.account_name, a.arr_usd
HAVING SUM(CASE WHEN e.event_date >= CURRENT_DATE - 30 THEN e.event_count ELSE 0 END)
     < 0.75 * NULLIF(SUM(CASE WHEN e.event_date < CURRENT_DATE - 30
            AND e.event_date >= CURRENT_DATE - 60 THEN e.event_count ELSE 0 END), 0)
ORDER BY a.arr_usd DESC;`
            }
          }
        ],
        keyTakeaways: [
          'Always use NULLIF(..., 0) to prevent divide-by-zero crashes and alias table columns cleanly.'
        ],
        terms: [
          {
            term: 'JOIN',
            definition: 'SQL operation combining rows from two related tables (e.g., accounts and usage_events) on a shared key like account_id.',
            example: 'Joining billing ARR with daily logins to spot high-dollar churn risk.'
          },
          {
            term: 'HAVING vs. WHERE',
            definition: 'WHERE filters individual rows BEFORE grouping; HAVING filters aggregated sums/counts AFTER GROUP BY.',
            example: 'Filtering accounts whose summed 30-day events fell below 75%.'
          }
        ],
        sideNotes: [
          {
            title: 'JD Insight: PostHog & Camunda SQL Checks',
            kind: 'jd-insight',
            body: 'Expect practical SQL prompts on take-home tests asking you to calculate retention by cohort or spot anomalous usage drops.'
          }
        ]
      },
      {
        id: 'w13-l4',
        title: 'Cloud Platforms: AWS, GCP, Azure & Kubernetes Concepts',
        readTime: '11 min',
        summary: 'Speak the everyday vocabulary of cloud architects — VPCs, IAM roles, containers, Kubernetes pods, and SaaS vs. self-managed deployments.',
        sections: [
          {
            heading: 'SaaS Cloud vs. VPC / Self-Managed Tradeoffs',
            paragraphs: [
              'Regulated enterprises frequently ask to run software (like Camunda 8, PostHog, or Teramind) inside their own AWS/GCP/Azure VPC or on-premises Kubernetes cluster. Knowing the operational split helps you scope deployments accurately.'
            ],
            table: {
              headers: ['Model', 'Who Manages Infra & Upgrades?', 'Typical Buyer'],
              rows: [
                ['Vendor-Hosted SaaS', 'Vendor runs servers, DB, scaling, patches', 'Fast-moving SMB / Mid-Market'],
                ['BYOC / Single-Tenant VPC', 'Runs in customer cloud account, vendor automates', 'Fintech & Healthcare'],
                ['Self-Managed (K8s / On-Prem)', 'Customer SREs manage upgrades, HA, backups', 'Banks, Gov & Defense']
              ]
            }
          }
        ],
        keyTakeaways: [
          'Self-managed Kubernetes deployments require 3x more proactive upgrade guidance than vendor-hosted SaaS.'
        ],
        terms: [
          {
            term: 'VPC (Virtual Private Cloud)',
            definition: 'An isolated private network inside AWS/GCP/Azure protecting databases and internal services from the public internet.',
            example: 'Requiring PrivateLink or IP allow-listing before connecting a BI warehouse.'
          },
          {
            term: 'Kubernetes (K8s)',
            definition: 'Open-source container orchestration engine managing autoscaling, health checks, and rolling updates of microservices.',
            example: 'Camunda 8 self-managed clusters deploy via Helm charts onto AWS EKS or GCP GKE.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Always Ask Cloud Version',
            kind: 'field-tip',
            body: 'Know whether the customer runs EKS/GKE/AKS and what K8s version they stay pinned to — old versions cause painful Helm install breaks.'
          }
        ]
      },
      {
        id: 'w13-l5',
        title: 'IT Security, Compliance & Enterprise Questionnaires',
        readTime: '11 min',
        summary: 'Navigate SOC 2 Type II, ISO 27001, GDPR, HIPAA, encryption at rest/in transit, and least-privilege IAM without freezing deals in InfoSec.',
        sections: [
          {
            heading: 'Four Concepts That Clear 80% of InfoSec Calls',
            paragraphs: [
              'Most CSMs panic when an enterprise InfoSec team sends a 180-row Excel spreadsheet. Learn the four foundational answers and maintain a pre-approved Trust Center packet ready to forward immediately.'
            ],
            bullets: [
              'Encryption: TLS 1.2/1.3 in transit (HTTPS) + AES-256 at rest (database/S3).',
              'Least Privilege (RBAC): Grant users and API keys only the narrowest permissions required.',
              'Compliance Frameworks: SOC 2 Type II (controls audited over time), ISO 27001 (global), GDPR (EU privacy & data residency), HIPAA (US healthcare + BAA).',
              'Incident Response & SLA: Documented breach notification windows (typically 24–72 hrs).'
            ]
          }
        ],
        keyTakeaways: [
          'Keep your company’s live Trust Center URL bookmarked — never guess security compliance answers by memory.'
        ],
        terms: [
          {
            term: 'SOC 2 Type II',
            definition: 'An independent audit verifying a SaaS company’s security, availability, and confidentiality controls operated effectively over 6–12 months.',
            example: 'Virtually every US enterprise procurement process asks for your latest SOC 2 Type II report.'
          },
          {
            term: 'DPA (Data Processing Addendum)',
            definition: 'A legally binding contract annex defining GDPR data handling, sub-processors, residency, and deletion obligations.',
            example: 'Required before any German or EU enterprise imports personal customer emails.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Never Improvise Security Claims',
            kind: 'warning',
            body: 'Always loop in InfoSec/Security Engineering for custom questionnaires — one inaccurate "yes, we support HIPAA" creates severe legal liability.'
          }
        ]
      },
      {
        id: 'w13-l6',
        title: 'Technical Communication: Translating Between Engineers & Executives',
        readTime: '10 min',
        summary: 'Become the rare translator who speaks deep root-cause precision to DevOps AND clean dollar/risk clarity to C-level executives in the same thread.',
        sections: [
          {
            heading: 'Dual-Layer Status Updates',
            paragraphs: [
              'When emailing mixed threads containing both a Staff Engineer and a VP, write a 2-sentence Executive Summary at the top followed by a labeled Technical Appendix below. Both readers finish happy in 30 seconds.'
            ],
            codeBlock: {
              label: 'Template: Dual-Layer Executive + Technical Update',
              language: 'text',
              content: `Executive Summary: Live patch syncing is fully restored across 100% of production nodes as of 14:10 UTC with zero data exposure. No renewal or audit dates are impacted.

Technical Detail (for Platform Eng):
- Root Cause: Expired outbound TLS proxy CA bundle blocked apt-esm repo polling on 42 hosts.
- Fix Applied: Updated ca-certificates package (v2025.04) and verified heartbeat via pro status --format json.
- Next Step: Added automated cert-expiry alert inside staging monitor (30d threshold).`
            }
          }
        ],
        keyTakeaways: [
          'Executives read top-down for business impact; engineers read for reproducibility and root cause — serve both explicitly.'
        ],
        terms: [
          {
            term: 'Dual-Layer Messaging',
            definition: 'Structuring technical communications with a plain-English business headline above granular technical diagnostics.',
            example: 'Eliminates back-and-forth "can you translate what that means for the board?" replies.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Own the First Paragraph',
            kind: 'playbook',
            body: 'Test every status memo by reading ONLY the first two sentences. If a busy COO still knows status, impact, and next date, it passes.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w13',
      company: 'Canonical',
      roleTitle: 'Technical Support & Account Engineer (Enterprise Linux)',
      title: 'Triage Sprint: 4 Simultaneous Tickets Including a Failing Production Patch Pipeline',
      difficulty: 'Advanced',
      businessModel: 'Enterprise Ubuntu Pro infrastructure support backed by strict P1–P4 SLAs across hybrid AWS/on-prem enterprise fleets.',
      scenario: [
        'It is Monday 8:30 AM. Four tickets sit in your queue simultaneously: (A) A bank’s production payment nodes failing OpenSSL CVE patches after a proxy change; (B) A mid-market admin asking how to write a PostgreSQL audit query; (C) A Fortune 500 InfoSec VP demanding your SOC 2 + DPA packet before a $300k Friday renewal; (D) A trial user annoyed about a dashboard font alignment glitch.'
      ],
      metrics: [
        { label: 'Ticket A Impact', value: 'P1 Security', note: '42 prod bank nodes unpatched' },
        { label: 'Ticket C Revenue', value: '$300k ARR', note: 'Renewal deadline Friday' },
        { label: 'Ticket B Type', value: 'P3 How-To', note: 'SQL cohort report' },
        { label: 'Ticket D Type', value: 'P4 Cosmetic', note: 'Trial UI quirk' }
      ],
      stakeholders: [
        { name: 'Bank SRE Lead', role: 'Ticket A Owner', priority: 'Restore OpenSSL CVE patching immediately', sentiment: 'Urgent' },
        { name: 'Enterprise InfoSec VP', role: 'Ticket C Owner', priority: 'Verify SOC 2 Type II + DPA compliance fast', sentiment: 'Time-pressed' }
      ],
      jdSkillsTested: [
        'Objective P1–P4 SLA triage under pressure',
        'Linux proxy/TLS/journalctl diagnostic intuition',
        'SOC 2 / DPA rapid response routing',
        'Dual-layer executive + engineering written updates'
      ],
      questions: [
        'Rank Tickets A–D in exact execution order and state the target response time and SLA classification for each.',
        'List the first 3 read-only Linux diagnostic commands you ask the Bank SRE Lead to run for Ticket A.',
        'Write a crisp Dual-Layer Update once the proxy TLS cert mismatch is identified.'
      ],
      idealApproach: [
        'Priority order: (1) Ticket A (P1 production security patch outage — immediate 15-min ack + SRE bridge); (2) Ticket C (Commercial Urgent — send Trust Center URL + loop InfoSec inside 1 hour to unblock $300k Friday close); (3) Ticket B (P3 — schedule async SQL template reply within 4 hrs); (4) Ticket D (P4 — thank user & log backlog ticket inside 24 hrs).',
        'Ask Bank SRE for: curl -Iv https://esm.ubuntu.com, sudo ua/pro status --format json, and journalctl / proxy CA bundle check.'
      ]
    },
    rolePlay: {
      id: 'rp-w13',
      title: 'Triage Bridge: Bank SRE Facing Blocked CVE Patches',
      company: 'Canonical',
      persona: 'Elena Vance, Principal SRE at Apex Bank',
      objective: 'Isolate the Linux proxy/TLS issue calmly using read-only checks and keep the CISO updated clearly.',
      brief: 'Production Ubuntu nodes stopped receiving High-severity OpenSSL patches right after Saturday’s firewall change.',
      steps: [
        {
          id: 'rp13-s1',
          speaker: 'Elena Vance',
          role: 'Principal SRE',
          message: 'Our compliance scanner just lit up red across 42 payment hosts — ESM apt updates are throwing SSL certificate errors since Saturday night. Are your Ubuntu repos down?',
          contextHint: 'Check status cleanly and guide read-only outbound TLS/proxy inspection without guessing wildly.',
          choices: [
            {
              label: 'Guide targeted read-only curl & pro status checks',
              quality: 'strong',
              responsePreview: 'Our repo status is 100% green globally right now, so let’s verify outbound routing from one affected node first. Could you share the output of `curl -Iv https://esm.ubuntu.com` and `pro status --format json`? Since this started right after Saturday’s firewall change, a missing proxy CA certificate is our fastest check.',
              feedback: 'Fast, structured, calm, and isolates the likely proxy TLS mismatch in one step.',
              customerReaction: 'Aha — `curl -Iv` shows `SSL certificate problem: self signed certificate in certificate chain`! Our new proxy swapped the CA bundle.'
            },
            {
              label: 'Tell her to turn off SSL verification globally',
              quality: 'weak',
              responsePreview: 'Just add `--insecure` or disable SSL checks in apt so updates go through faster tonight.',
              feedback: 'Disabling TLS verification on banking payment servers violates basic security compliance and exposes nodes to MITM attacks!',
              customerReaction: 'Absolutely not — our CISO would fire both of us.'
            }
          ]
        }
      ],
      debriefPoints: [
        'Never recommend disabling TLS/SSL verification in production environments.',
        'Isolate vendor status vs. customer network/proxy changes in the very first diagnostic step.'
      ]
    },
    assignment: {
      id: 'assign-w13',
      title: 'Technical Triage Playbook + PostgreSQL Cohort Query',
      deliverableType: 'Portfolio Technical Artifact',
      estimatedTime: '60 min',
      brief: 'Submit a prioritized 4-ticket triage memo, Linux diagnostic checklist, and a clean commented PostgreSQL query spotting usage drops across accounts >$40k ARR.',
      requirements: [
        'Rank Tickets A–D with SLA classification, owner, and exact target response times.',
        'Include 5 safe read-only Linux commands and what each verifies.',
        'Write a commented PostgreSQL query handling divide-by-zero safely with NULLIF.'
      ],
      rubric: [
        'Sound security hygiene (zero --insecure shortcuts)',
        'Syntactically valid, readable PostgreSQL query',
        'Crisp dual-layer communication for SRE + CISO'
      ],
      template: `# Technical Support Triage Playbook & SQL Check

## 1. Queue Priority Order
1. Ticket A (P1 — 15m SLA): Bank CVE patching TLS issue
2. Ticket C (Commercial Urgent — 1h SLA): $300k InfoSec SOC 2 packet
3. Ticket B (P3 — 4h SLA): SQL audit query coaching
4. Ticket D (P4 — 24h SLA): Trial UI font bug

## 2. Read-Only Linux Checklist
...

## 3. PostgreSQL Usage Drop Query
...`,
      portfolioTip: 'Pasting one clean, verified SQL query inside your Notion portfolio immediately validates TCS technical readiness.'
    }
  },
  {
    week: 14,
    title: 'Customer Success Plans & Health Score Models',
    shortTitle: 'Customer Success Plans & Health Score Models',
    subtitle: 'Building Living Success Plans, Designing Health Score Frameworks & Tracking ROI',
    track: 'Applied Practice',
    icon: 'clipboard',
    accentColor: 'border-t-indigo-500',
    iconBg: 'bg-indigo-50',
    iconText: 'text-indigo-600',
    accentHex: '#4f46e5',
    primaryCompany: 'Camunda',
    lessons: [
      {
        id: 'w14-l1',
        title: 'Turning Static Success Plans Into Executive Decision Tools',
        readTime: '11 min',
        summary: 'Upgrade basic task checklists into living ROI-anchored Success Plans that C-level sponsors actually review quarterly.',
        sections: [
          {
            heading: 'Four Ingredients That Keep Success Plans Alive',
            paragraphs: [
              'A static PDF emailed once after kickoff dies quietly. Living Success Plans connect every technical sprint directly to a business metric owned by an executive sponsor.'
            ],
            bullets: [
              'North-Star Value Metric (dollar savings, hours reclaimed, outage risk eliminated).',
              'Baseline vs. Current vs. Target progress columns updated live before every call.',
              'Red/Amber/Green milestone health paired with a named customer owner.',
              'Explicit Executive Sponsor Sign-Off date so goals survive champion turnover.'
            ]
          }
        ],
        keyTakeaways: [
          'Update the Success Plan in the first 3 minutes of every bi-weekly check-in so both sides view it as the single source of truth.'
        ],
        terms: [
          {
            term: 'North-Star Value Metric',
            definition: 'The single business outcome that justifies an entire SaaS investment in the CFO’s eyes.',
            example: 'Cutting manual claims exception handling from 42 hours to 4 hours using Camunda.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Track Baseline Screenshots',
            kind: 'field-tip',
            body: 'Always capture a "Before" baseline screenshot on Day 7 — trying to reconstruct pre-launch pain 10 months later fails.'
          }
        ]
      },
      {
        id: 'w14-l2',
        title: 'Calibrating & Backtesting Health Score Frameworks',
        readTime: '12 min',
        summary: 'Use historical churn vs. renewal outcomes to tune false positives and false negatives out of your health score model.',
        sections: [
          {
            heading: 'Testing Whether Your Model Actually Predicts Churn',
            paragraphs: [
              'A health score is worthless if 60% of churned accounts showed "Green" 90 days before canceling. Run a quarterly calibration audit comparing actual renewals against scores from 120 days earlier — then down-weight noisy vanity signals and elevate proven predictive signals.'
            ]
          }
        ],
        keyTakeaways: [
          'Eliminate false positives (watermelons) by pairing usage volume with executive responsiveness and champion tenure.'
        ],
        terms: [
          {
            term: 'Backtesting',
            definition: 'Running a newly weighted health score formula against past quarters’ renewal/churn outcomes to verify predictive accuracy before rolling it live.',
            example: 'Confirming Red accounts churned at 5x the rate of Green accounts.'
          }
        ],
        sideNotes: [
          {
            title: 'Try the Interactive Lab Below',
            kind: 'playbook',
            body: 'Tune weights across adoption, technical support, relationship, and commercial metrics inside our Health Score Lab right below.'
          }
        ],
        embeddedLab: 'health-score'
      },
      {
        id: 'w14-l3',
        title: 'Tracking & Presenting Hard ROI (Value Realization)',
        readTime: '10 min',
        summary: 'Build transparent, conservative ROI formulas CFOs actually trust — avoiding inflated vendor calculator exaggeration.',
        sections: [
          {
            heading: 'Conservative ROI Wins Every Finance Review',
            paragraphs: [
              'CFOs laugh at vendor slides claiming "1,400% ROI!" Show conservative, customer-validated inputs (e.g., actual hourly rate × logged volume × 50% efficiency assumption) so Finance trusts your credibility instantly.'
            ]
          }
        ],
        keyTakeaways: [
          'Label every assumption explicitly and invite the CFO to tweak the hourly rate live on the call — co-authored ROI never gets dismissed.'
        ],
        terms: [
          {
            term: 'Conservative ROI Assumption',
            definition: 'Intentionally discounting estimated savings (e.g., using 50%–70% of max time saved) so finance leaders view the business case as credible and defensible.',
            example: 'Claiming $180k conservative savings on a $70k platform beats an unbelievable $1.2M slide.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Hard vs. Soft Savings',
            kind: 'playbook',
            body: 'Always highlight hard savings first (retired legacy licenses, prevented SLA fines) before soft savings (employee morale, future speed).'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w14',
      company: 'Camunda',
      roleTitle: 'Enterprise Technical CSM',
      title: 'Building a Multi-Department Success Plan & ROI Tracker for a Global Bank',
      difficulty: 'Advanced',
      businessModel: 'Enterprise orchestration licenses powering critical high-throughput banking workflows across multiple regional squads.',
      scenario: [
        'EuroTrust Bank uses Camunda ($320k ARR) across one retail loan-origination team. They want to prove unmistakable ROI inside 90 days to unlock a second wave (Commercial Lending — potential +$180k expansion) — but two legacy Java teams still bypass orchestration with manual spreadsheet queues.'
      ],
      metrics: [
        { label: 'Current ARR', value: '$320,000', note: 'Retail Loans cluster' },
        { label: 'Expansion Upside', value: '+$180,000', note: 'Commercial Lending' },
        { label: 'Avg Loan Cycle', value: '9.4 days → 2.1d', note: '78% faster processing' },
        { label: 'Audit SLA Fines', value: '$14k/mo → $0', note: 'Hard cash savings' }
      ],
      stakeholders: [
        { name: 'Beatrice Lind', role: 'VP of Banking Ops', priority: 'Hard compliance savings + fast Commercial Lending rollout', sentiment: 'Champion' },
        { name: 'Martin Keller', role: 'Head of Internal Audit', priority: 'Immutable BPMN process audit trails', sentiment: 'Supportive' }
      ],
      jdSkillsTested: [
        'Translating technical telemetry into CFO-ready hard ROI',
        'Designing multi-department Success Plans with exit gates',
        'Backtesting enterprise health scores'
      ],
      questions: [
        'Draft EuroTrust’s conservative annual ROI calculation separating hard savings vs. capacity gains.',
        'Which 3 metrics prove to Commercial Lending that Camunda is safe to replicate?'
      ],
      idealApproach: [
        'Hard savings alone ($14k/mo × 12 = $168k/yr avoided SLA fines) already pay back 52% of the entire license — before even counting 78% faster loan cycle revenue pull-forward.',
        'Highlight immutable audit visibility for Internal Audit and zero unplanned downtime across 90 days.'
      ]
    },
    rolePlay: {
      id: 'rp-w14',
      title: 'Validating Your Conservative ROI Model With a Skeptical CFO',
      company: 'Camunda',
      persona: 'Henrik Holm, Deputy CFO at EuroTrust Bank',
      objective: 'Co-author believable savings numbers live rather than defending inflated vendor claims.',
      brief: 'Henrik leans forward during your ROI review and questions your labor-hour savings slide.',
      steps: [
        {
          id: 'rp14-s1',
          speaker: 'Henrik Holm',
          role: 'Deputy CFO',
          message: 'Every SaaS vendor puts "$600k saved in staff hours" on slides. I don’t lay off staff when a form runs faster — convince me this pays back real cash.',
          contextHint: 'Strip out soft labor claims immediately and anchor on verifiable hard cash (avoided SLA penalties, retired tooling, faster revenue turn).',
          choices: [
            {
              label: 'Strip soft hours & anchor on hard SLA penalty savings',
              quality: 'strong',
              responsePreview: 'Totally fair pushback — let’s throw out the soft labor line completely for a moment. Strictly from your own audited ops logs, eliminating late-loan SLA penalties saved $168k in direct hard cash this year, and cutting loan approval from 9.4 days to 2.1 days accelerated quarterly fee recognition. Let’s plug in whatever conservative discount rate you trust.',
              feedback: 'CFOs immediately respect vendors who discard inflated soft math and invite co-authored scrutiny.',
              customerReaction: 'Thank you — finally a realistic model. $168k hard savings makes the expansion business case straightforward.'
            },
            {
              label: 'Argue that industry analysts agree with your calculator',
              quality: 'weak',
              responsePreview: 'Actually Gartner benchmarks say banks save at least 400% over three years, so our slide is already conservative.',
              feedback: 'Analyst averages mean zero to a skeptical CFO reviewing real cash budgets.',
              customerReaction: 'Gartner doesn’t balance my P&L. Show me real EuroTrust cash.'
            }
          ]
        }
      ],
      debriefPoints: [
        'Lead CFO reviews with hard cash (penalties avoided, licenses retired) before soft productivity hours.',
        'Co-edit ROI assumptions live — skepticism melts when the CFO owns the inputs.'
      ]
    },
    assignment: {
      id: 'assign-w14',
      title: 'Living Customer Success Plan & Conservative ROI Sheet',
      deliverableType: 'Portfolio ROI & MSP Package',
      estimatedTime: '60 min',
      brief: 'Build EuroTrust Bank’s multi-quarter Success Plan paired with a transparent hard-vs-soft ROI table ready to drop into an executive deck.',
      requirements: [
        'Separate Hard Cash Savings from Soft Capacity Gains clearly.',
        'Include an interactive baseline → current → target tracker for 3 outcomes.',
        'Document Commercial Lending expansion exit gates.'
      ],
      rubric: [
        'Credible, conservative finance math',
        'No vague buzzword targets',
        'Co-signable by a VP of Ops and Deputy CFO'
      ],
      template: `# Living Success Plan & Conservative ROI — EuroTrust Bank

## 1. Hard Cash Savings (CFO Verified)
- SLA Penalty Reduction: $14,000/mo → $0/mo = **$168,000/yr**
- Legacy Scheduler License Retired: **$45,000/yr**

## 2. Operational Outcomes (Baseline → Current → Target)
- Loan Cycle Time: 9.4 days → 2.1 days (Target: < 2.0 days)
- Audit Trail Coverage: 60% → 100% immutable BPMN logs

## 3. Phase 2 Expansion Gate (Commercial Lending +$180k)
...`,
      portfolioTip: 'Pair this sheet with a screenshot of your interactive Health Score Lab configuration.'
    }
  },
  {
    week: 15,
    title: 'QBR Mastery & Renewal Negotiation',
    shortTitle: 'QBR Mastery & Renewal Negotiation',
    subtitle: 'Designing & Delivering QBRs, Renewal Playbooks, Objection Handling & Competitive Defense',
    track: 'Applied Practice',
    icon: 'dollar',
    accentColor: 'border-t-emerald-500',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-600',
    accentHex: '#059669',
    primaryCompany: 'TestGorilla',
    lessons: [
      {
        id: 'w15-l1',
        title: 'Designing Executive QBR Decks That Never Bore Sponsors',
        readTime: '11 min',
        summary: 'Cut bloated 30-slide decks down to 6 punchy executive slides centered on outcomes, peer benchmarks, risk honesty, and next-quarter bets.',
        sections: [
          {
            heading: 'The 6-Slide Executive QBR Blueprint',
            paragraphs: [
              'Every additional slide lowers executive attention. Keep your live QBR strictly to 6 visual slides — put raw ticket logs and detailed exports in an appendix sent beforehand.'
            ],
            steps: [
              { title: 'Slide 1: Executive Summary (TL;DR)', detail: '3 metrics won, 1 honest gap, 2 forward decisions.' },
              { title: 'Slide 2: Verified ROI & Milestones', detail: 'Baseline vs. Current tied to the customer’s original buying goals.' },
              { title: 'Slide 3: Adoption & Peer Benchmark', detail: 'Visual comparison showing where they outperform and where headroom sits.' },
              { title: 'Slide 4: Product Friction & Fixes', detail: 'Candid status of open technical requests with real ship dates.' },
              { title: 'Slide 5: Strategic Roadmap (Next 90d)', detail: 'Align on upcoming company shifts (M&A, hiring surge, audit).' },
              { title: 'Slide 6: Agreed Actions & Single Owners', detail: 'Dated commitments locked before leaving the room.' }
            ]
          }
        ],
        keyTakeaways: [
          'If you need 25 slides to prove value, you didn’t distill the story sharply enough.'
        ],
        terms: [
          {
            term: 'Executive Pre-Read',
            definition: 'A concise 1-page brief emailed 48 hours ahead of a QBR so executives arrive informed and spend the call debating future decisions.',
            example: 'Eliminates reading backward-looking charts aloud.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Always Close With Decisions',
            kind: 'field-tip',
            body: 'End every QBR by asking for one specific decision — e.g., greenlighting the pilot integration or locking renewal paperwork timing.'
          }
        ]
      },
      {
        id: 'w15-l2',
        title: 'Objection Handling & Competitive Defense Playbooks',
        readTime: '12 min',
        summary: 'Respond to "Competitor X offered us 40% cheaper!" with calm switching-cost math, technical parity honesty, and executive confidence.',
        sections: [
          {
            heading: 'The LAER Loop for Competitive Objections',
            paragraphs: [
              'Never trash-talk competitors — it instantly signals insecurity. Run Listen → Acknowledge → Explore → Respond anchored in true switching costs (re-integration engineering hours, training dip, compliance re-audit).'
            ],
            bullets: [
              'Ask: "What specific gap drove you to take their demo?" (Often it’s one missing workflow you already support!).',
              'Quantify Total Switching Cost: Rebuilding SSO, ATS webhooks, and retraining 40 users frequently wipes out a 25% headline license discount for 18 months.',
              'Offer Fair Proof: Run a clean feature-by-feature gap comparison instead of vague marketing claims.'
            ]
          }
        ],
        keyTakeaways: [
          'Headline license price is rarely the real total cost — surface switching, migration, and retraining risk honestly.'
        ],
        terms: [
          {
            term: 'Switching Cost',
            definition: 'The combined engineering, migration, retraining, downtime, and compliance audit expense of moving off an embedded platform onto a competitor.',
            example: 'A $15k cheaper rival tool often costs $65k in hidden HRIS migration work.'
          },
          {
            term: 'LAER',
            definition: 'Objection-handling framework: Listen, Acknowledge, Explore (uncover real root issue), Respond (tailored value/tradeoff).',
            example: 'Uncovering whether "too expensive" means "budget freeze" or "unused modules."'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Never Trash-Talk Rivals',
            kind: 'warning',
            body: 'Respecting a competitor’s strengths while clarifying where you uniquely win builds instant executive credibility.'
          }
        ]
      },
      {
        id: 'w15-l3',
        title: 'Multi-Year Renewal & Discount Guardrails',
        readTime: '10 min',
        summary: 'Build structured 3-option renewal tables (Good / Better / Best) giving buyers healthy choice without giving away margin blindly.',
        sections: [
          {
            heading: 'Why 3-Option Proposals Outperform Single Quotes',
            paragraphs: [
              'Sending one take-it-or-leave-it renewal quote puts the buyer into a yes/no mindset. Presenting 3 structured options shifts their brain to "which option fits our roadmap best?"'
            ]
          }
        ],
        keyTakeaways: [
          'Anchor the highest-value multi-year consolidation option alongside a clean 1-year baseline.'
        ],
        terms: [
          {
            term: 'Option Anchoring',
            definition: 'Structuring proposals with 3 tiers (Baseline 1-Yr, Recommended 2-Yr, Strategic Expansion) to shift negotiation from price rejection toward value fit.',
            example: 'More buyers choose the balanced middle 2-year option than when offered a single flat quote.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Lock Notice Cap',
            kind: 'playbook',
            body: 'Offering a capped 5% annual renewal uplift inside a 2-year deal wins instant procurement appreciation.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w15',
      company: 'TestGorilla',
      roleTitle: 'Senior Renewal & CS Manager',
      title: 'Defending a $58k Renewal Against a Rival Offering 35% Off Headline Price',
      difficulty: 'Advanced',
      businessModel: 'Annual skills-testing SaaS competing against legacy assessment vendors and lower-cost lightweight quiz tools.',
      scenario: [
        'PulseMedia ($58k ARR, renewing in 48 days) just emailed saying a lower-cost startup quoted $37k/yr for basic coding & personality quizzes. Their HR team loves TestGorilla’s anti-cheating proctoring and validated question library, yet the new Procurement Manager only sees the $21k line-item gap.'
      ],
      metrics: [
        { label: 'Current ARR', value: '$58,000', note: 'Renewal in 48 days' },
        { label: 'Rival Quote', value: '$37,000/yr', note: '35% cheaper sticker' },
        { label: 'Switching Cost Est.', value: '$34,000', note: 'ATS rebuild + training' },
        { label: 'Cheating Flagged', value: '112 attempts', note: 'Blocked in past 12 mo' }
      ],
      stakeholders: [
        { name: 'Derek Stone', role: 'Procurement Manager', priority: 'Show cost discipline & lower SaaS invoice', sentiment: 'Transactional' },
        { name: 'Priya Sharma', role: 'Head of Talent Acquisition', priority: 'Keep anti-cheating validation & ATS stability intact', sentiment: 'Champion' }
      ],
      jdSkillsTested: [
        'LAER competitive objection handling',
        'Switching-cost financial modeling',
        '3-option renewal anchoring (Good/Better/Best)'
      ],
      questions: [
        'How do you arm Priya internally with a 1-page switching-cost memo for Derek?',
        'Build a 3-option renewal table bridging Derek’s budget target without dropping TestGorilla’s value.'
      ],
      idealApproach: [
        'Total Year-1 cost of switching = $37k rival + ~$34k rebuild/retraining/bad-hire risk = $71k (MORE expensive than staying!).',
        'Offer a 2-year Give-Get loyalty option (~$52k/yr) locking capped uplift + free test-library expansion.'
      ]
    },
    rolePlay: {
      id: 'rp-w15',
      title: 'Competitive Defense Call With Procurement',
      company: 'TestGorilla',
      persona: 'Derek Stone, Procurement Manager at PulseMedia',
      objective: 'Hold price integrity calmly, expose hidden switching costs, and pivot toward a 2-year loyalty option.',
      brief: 'Derek opens straight to the $21k quote difference on a 48-day renewal clock.',
      steps: [
        {
          id: 'rp15-s1',
          speaker: 'Derek Stone',
          role: 'Procurement Manager',
          message: 'I have a competing quote on my desk for $37,000 — $21k cheaper than your renewal. Unless you match $37k by Friday, I’m recommending we switch.',
          contextHint: 'Run LAER: stay calm, acknowledge his mandate, explore parity differences, and frame total Year-1 switching cost honestly.',
          choices: [
            {
              label: 'Explore parity + surface real switching cost + offer 2-yr option',
              quality: 'strong',
              responsePreview: 'Totally respect your mandate to audit spend closely. Before assuming apples-to-apples, did their quote include automated proctoring, validated psychometric scoring, and live Greenhouse integration? Last year alone anti-cheating caught 112 flagged assessments for Priya’s team, and rebuilding ATS workflows + retraining recruiters typically costs ~$30k+ in Year 1. While we can’t drop to $37k, we can lock a 2-year loyalty rate at $52k/yr with capped uplift — protecting both your budget and Priya’s hiring integrity.',
              feedback: 'Textbook competitive defense: zero rival bashing, sharp math, clear Give-Get.',
              customerReaction: 'Fair point — I hadn’t factored Greenhouse rebuild time or proctoring parity. Send the 2-year option table and let’s loop Priya in tomorrow.'
            },
            {
              label: 'Slash price straight to $37k immediately',
              quality: 'weak',
              responsePreview: 'Okay, let me beg my VP to match $37k so we don’t lose you.',
              feedback: 'Caving instantly validates that you were overcharging and trains procurement to play the same card every single renewal.',
              customerReaction: 'Great — since you could drop 35% that fast, what about $32k?'
            }
          ]
        }
      ],
      debriefPoints: [
        'Anchor comparison on Total Cost of Ownership (license + switching + risk), never sticker price alone.',
        'Always leave a clean Give-Get trade on the table.'
      ]
    },
    assignment: {
      id: 'assign-w15',
      title: '6-Slide QBR Outline & 3-Option Renewal Proposal',
      deliverableType: 'Portfolio Deck Outline + Quote Sheet',
      estimatedTime: '60 min',
      brief: 'Create the 6-slide executive QBR structure and a Good/Better/Best 3-option renewal sheet defending PulseMedia against the $37k competitor quote.',
      requirements: [
        'Include an explicit TCO Switching Cost comparison table.',
        'Present 3 renewal options with clear Give-Get conditions.',
        'Draft a 1-page Executive Pre-Read email.'
      ],
      rubric: [
        'Sharp TCO comparison avoiding rival trash-talk',
        'Structured 6-slide visual economy',
        'Compelling executive pre-read'
      ],
      template: `# 6-Slide QBR & Competitive Renewal Proposal — PulseMedia

## 1. Switching Cost vs. Stay Comparison (Year 1)
- Stay (Option B — 2-Yr Loyalty): $52,000/yr total
- Switch (Rival): $37,000 license + $34,000 estimated migration/ATS/training = **$71,000 Yr 1**

## 2. 3-Option Renewal Matrix
- Option A (1-Yr Standard): $58,000/yr
- Option B (2-Yr Recommended): $52,000/yr + capped 3% future uplift + bonus library seats
- Option C (2-Yr Enterprise): $64,000/yr adding custom API webhooks + dedicated TAM hours

## 3. 6-Slide QBR Run-of-Show
...`,
      portfolioTip: 'Recruiters hiring Enterprise/Mid-Market CSMs routinely ask for a mock QBR deck — turn this outline straight into a slide deck!'
    }
  },
  {
    week: 16,
    title: 'CS Communication & AI Tools',
    shortTitle: 'CS Communication & AI Tools',
    subtitle: 'Email Mastery, AI Prompt Engineering & CS Platform Configuration',
    track: 'Applied Practice',
    icon: 'bot',
    accentColor: 'border-t-violet-500',
    iconBg: 'bg-violet-50',
    iconText: 'text-violet-600',
    accentHex: '#7c3aed',
    primaryCompany: 'Teramind',
    lessons: [
      {
        id: 'w16-l1',
        title: 'Executive Email Mastery: Write Emails Busy VPs Actually Reply To',
        readTime: '10 min',
        summary: 'Apply the 125-word rule, subject-line precision, and single-CTA discipline to double reply rates from busy executives and engineers.',
        sections: [
          {
            heading: 'Before vs. After: Rewriting a Weak CS Email',
            paragraphs: [
              'Most CS emails bury the real ask inside three paragraphs of throat-clearing. Compare these two versions side by side:'
            ],
            codeBlock: {
              label: 'After: Crisp 68-Word Executive Email',
              language: 'text',
              content: `Subject: Decision needed Thu: Kestrel DLP false-positive fix (92% drop)

Hi Sandra,

Quick update: our staging tuning dropped researcher false positives from 1,940/day down to 14/day while keeping clinical IP rules live.

Next step (1 choice):
- Option A: Promote the tuned policy to US teams Thursday 9 AM ET.
- Option B: Hold one extra week to inspect logs together.

Reply "A" or "B" and I’ll schedule the exact switch window.

Best,
[Name]`
            }
          }
        ],
        keyTakeaways: [
          'One clear ask per email. If a VP can reply in 3 seconds ("A" or "Yes, Tuesday works"), reply rates triple.'
        ],
        terms: [
          {
            term: 'Single-CTA Rule',
            definition: 'Limiting every customer email to one unmistakable action or binary choice so busy readers never defer replying.',
            example: 'Asking "Reply A or B" beats listing 5 open-ended questions.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Subject Lines Carry Decisions',
            kind: 'field-tip',
            body: 'Put the action + deadline right inside the subject line: "Action by Thu: SSO cert expires June 12."'
          }
        ]
      },
      {
        id: 'w16-l2',
        title: 'Advanced AI Prompt Chains for CS Scale',
        readTime: '11 min',
        summary: 'Chain multi-step prompts for weekly portfolio digests, objection simulations, and competitive battlecards using real sanitized CS scenarios.',
        sections: [
          {
            heading: 'Using AI as Your Private Role-Play Coach',
            paragraphs: [
              'You can practice tough executive calls before walking onto Zoom by turning an AI assistant into a skeptical CFO or angry CISO who grades your responses immediately.'
            ],
            codeBlock: {
              label: 'Copyable Prompt: Interactive Executive Simulator',
              language: 'prompt',
              content: `Act as a skeptical VP of Engineering evaluating our renewal in 45 days.
Your concerns: (1) occasional 429 API limits, (2) 20% budget cut mandate.
Wait for my reply one turn at a time. Stay realistic and tough — do not accept vague promises.
After 3 turns, score my performance across Empathy, Commercial Backbone, and Technical Clarity (1-5 each) and show one stronger phrasing rewrite.`
            }
          }
        ],
        keyTakeaways: [
          'Practice high-stakes conversations live with an AI sparring partner before every big renewal call.'
        ],
        terms: [
          {
            term: 'Prompt Chaining',
            definition: 'Breaking a complex task into sequential prompts (e.g., Extract Facts → Identify Risks → Draft Email) so accuracy stays dramatically higher.',
            example: 'Never ask one giant prompt to analyze raw logs AND write a board slide simultaneously.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: Role-Play Before Interviews',
            kind: 'playbook',
            body: 'Paste the exact job description into that sparring prompt to simulate realistic panel objections!'
          }
        ]
      },
      {
        id: 'w16-l3',
        title: 'Configuring CS Platform Triggers, Views & Automated Emails',
        readTime: '11 min',
        summary: 'Design clean trigger-action automation rules inside HubSpot/Zendesk/CSPs without accidentally spamming VIP enterprise buyers.',
        sections: [
          {
            heading: 'Automation Safety Rules (Never Spam a $200k Buyer)',
            paragraphs: [
              'Before turning on any automated lifecycle email sequence, add three mandatory suppression filters: Open P1/P2 Ticket, Active Red Override, and Recent Exec Meeting (<7 days).'
            ]
          }
        ],
        keyTakeaways: [
          'Nothing ruins credibility faster than an automated "Hope you’re loving our product!" email arriving during an active P1 outage.'
        ],
        terms: [
          {
            term: 'Suppression Rule',
            definition: 'An automated exclusion filter pausing cheerful/marketing outreach whenever an account faces open outages, overdue billing, or Red health.',
            example: 'Pause NPS surveys immediately whenever open P1 tickets > 0.'
          }
        ],
        sideNotes: [
          {
            title: 'Warning: Always Test on Seed Contacts',
            kind: 'warning',
            body: 'Run every automated email rule against internal test accounts first to catch broken {{first_name}} merge tags.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w16',
      company: 'Teramind',
      roleTitle: 'Customer Communication & AI Enablement Lead',
      title: 'Overhauling Automated Lifecycle Messaging After an Embarrassing P1 NPS Blast',
      difficulty: 'Intermediate',
      businessModel: 'Enterprise security software where trust, precision, and zero tone-deaf outreach matter deeply to CISOs and IT Directors.',
      scenario: [
        'Last Friday, while three major accounts ($420k combined ARR) struggled through an active agent update outage, an automated HubSpot workflow fired a cheerful "Love Teramind? Leave us a G2 review for a $25 gift card!" email straight to their CISOs.',
        'Your VP asks you to design safe suppression rules, draft an immediate executive apology note, and build an AI-assisted review checklist preventing tone-deaf automation forever.'
      ],
      metrics: [
        { label: 'Impacted ARR', value: '$420,000', note: '3 Enterprise CISOs hit' },
        { label: 'Root Cause', value: 'Missing filter', note: 'No Zendesk P1 suppression' },
        { label: 'Fix Priority', value: 'Immediate', note: 'Apology + rule overhaul' }
      ],
      stakeholders: [
        { name: 'Impacted CISOs (3)', role: 'Enterprise Security Buyers', priority: 'Want proof vendor monitors their actual operational status', sentiment: 'Irritated' },
        { name: 'Marketing Ops', role: 'Lifecycle Campaign Owner', priority: 'Keep G2 review campaign active for healthy accounts', sentiment: 'Cooperative' }
      ],
      jdSkillsTested: [
        'Cross-tool automation suppression governance',
        'Crisp executive apology writing (<100 words)',
        'AI-assisted messaging QA'
      ],
      questions: [
        'Draft the <100-word human apology email to the affected CISOs without blaming Marketing.',
        'Specify 5 mandatory suppression filters every future automated CS/Marketing email must pass.'
      ],
      idealApproach: [
        'Own the mistake cleanly in 2 sentences, confirm suppression is already fixed, and give the concrete ETA for their P1 patch.',
        'Enforce global suppression filters: Open P1/P2 Ticket, Health = Red, Active Escalation Tag, Renewal Notice Open, Recent Exec Touch <7d.'
      ]
    },
    rolePlay: {
      id: 'rp-w16',
      title: 'Aligning Marketing Ops to Install Global CS Suppression Gates',
      company: 'Teramind',
      persona: 'Chloe Park, Marketing Ops Manager',
      objective: 'Install mandatory HubSpot + Zendesk suppression filters collaboratively without stifling healthy advocacy campaigns.',
      brief: 'Chloe worries extra suppression lists will hurt her quarterly G2 review target.',
      steps: [
        {
          id: 'rp16-s1',
          speaker: 'Chloe Park',
          role: 'Marketing Ops Manager',
          message: 'If CS keeps blocking our outreach lists every time someone files a ticket, I’ll miss my Q3 G2 review quota. Why can’t we just keep emailing the whole customer base?',
          contextHint: 'Show her how excluding angry P1 accounts actually INCREASES her review conversion & average star rating!',
          choices: [
            {
              label: 'Align around rating protection + narrow strictly to P1/P2 & Red',
              quality: 'strong',
              responsePreview: 'Totally fair — I don’t want to shrink your healthy pool either. That’s why we only suppress active P1/P2 outages and Red accounts — usually under 5% of the base. Filtering those out actually boosts your G2 rating AND protects $420k of renewals from 1-star retaliation reviews.',
              feedback: 'Wins instant allyship by connecting CS guardrails directly to Marketing’s own KPI (star rating & conversion!).',
              customerReaction: 'Oh, only P1/P2 and Red? That makes total sense — and avoids 1-star blowups too. Let’s build the live Zendesk sync filter today.'
            },
            {
              label: 'Escalate to remove Marketing access to customers',
              quality: 'weak',
              responsePreview: 'We need CS to approve every single Marketing email manually from now on.',
              feedback: 'Manual bottlenecks create friction and don’t scale.',
              customerReaction: 'That’ll delay every campaign by two weeks!'
            }
          ]
        }
      ],
      debriefPoints: [
        'Frame suppression rules as protecting both retention AND Marketing’s review scores.',
        'Keep gates automated and surgical (P1/P2 & Red) instead of manual approvals.'
      ]
    },
    assignment: {
      id: 'assign-w16',
      title: 'Executive Email Library & Automation Suppression SOP',
      deliverableType: 'Portfolio Email + Automation Pack',
      estimatedTime: '45 min',
      brief: 'Build a reusable library of 3 sub-125-word executive emails (Outage Apology, Kickoff Recap, Renewal T-90) plus a 5-rule Global Automation Suppression SOP.',
      requirements: [
        'Every email strictly under 125 words with one clear single CTA.',
        'Include 5 explicit cross-tool suppression rules (HubSpot / Zendesk / CSP).'
      ],
      rubric: [
        'Zero corporate filler or throat-clearing',
        'Human, accountable tone during apology',
        'Practical suppression triggers easy for Ops to build'
      ],
      template: `# Executive Email Library & Suppression SOP

## 1. Global Suppression Filters
- [ ] Open Zendesk P1 or P2 ticket > 0
- [ ] Account Health Score = Red / Override active
- [ ] Renewal Opt-out / Legal negotiation open
- [ ] Executive sponsor call within past 7 days
- [ ] Active onboarding Day < 30 (hold G2/NPS asks)

## 2. Three Executive Emails (<125 words each)
- Email A: P1 Automation Apology
- Email B: Post-Kickoff Recap
- Email C: T-90 Renewal Preview`,
      portfolioTip: 'Short, punchy writing stands out immediately in hiring manager inboxes and take-home screens.'
    }
  },
  {
    week: 17,
    title: 'Role Play Mastery & Portfolio Building',
    shortTitle: 'Role Play Mastery & Portfolio Building',
    subtitle: 'Onboarding, Difficult Conversations, Executive Presence, Competitive Defense & Career Portfolio',
    track: 'Capstone',
    icon: 'trophy',
    accentColor: 'border-t-rose-500',
    iconBg: 'bg-rose-50',
    iconText: 'text-rose-600',
    accentHex: '#e11d48',
    primaryCompany: 'PostHog',
    lessons: [
      {
        id: 'w17-l1',
        title: 'Assembling a Hiring-Manager-Stopping CS Portfolio',
        readTime: '11 min',
        summary: 'Curate your top 4–5 completed artifacts from Weeks 1–16 into a clean Notion or PDF portfolio you can drop straight into applications and interview loops.',
        sections: [
          {
            heading: 'What Actually Gets You Hired Faster Than a Resume',
            paragraphs: [
              'Hundreds of applicants claim "passionate customer advocate." Almost zero applicants attach a clean, tailored 4-artifact Technical CS Portfolio showing an actual Mutual Success Plan, weighted Health Score model, API/SQL debugging runbook, and 1-page Executive QBR brief.'
            ],
            bullets: [
              'Artifact 1: 30-60-90 Day Mutual Success Plan (Week 2 — HubSpot)',
              'Artifact 2: Weighted Health Score & Red Override Spec (Week 4 — Canonical)',
              'Artifact 3: Technical API / SQL Troubleshooting Runbook (Weeks 10 / 13 — PostHog)',
              'Artifact 4: 6-Slide Executive QBR & TCO Renewal Proposal (Weeks 6 / 15 — TestGorilla)',
              'Artifact 5: AI-Assisted CS Automation Workflow + Prompts (Week 11)'
            ]
          }
        ],
        keyTakeaways: [
          'Use the Portfolio Hub in this app to review, polish, and export all 17 saved assignments as a single crisp Markdown portfolio.'
        ],
        terms: [
          {
            term: 'Proof-of-Work Portfolio',
            definition: 'Public, sanitized operational templates and fictional company case studies demonstrating exact day-one job mastery.',
            example: 'Never include real confidential customer data — use realistic fictionalized scenarios like PayFlow or EuroTrust.'
          }
        ],
        sideNotes: [
          {
            title: 'Field Tip: Send a 2-Minute Loom Tour',
            kind: 'field-tip',
            body: 'Drop a link to your exported portfolio plus a sharp 2-minute Loom walkthrough straight inside cold applications to hiring managers.'
          }
        ]
      },
      {
        id: 'w17-l2',
        title: 'Acing the Panel Mock Call & Executive Presence',
        readTime: '10 min',
        summary: 'Prepare for live SaaS mock kickoff, mock QBR, and difficult-conversation panel loops with calm pacing and disciplined discovery.',
        sections: [
          {
            heading: 'The 5 Scoring Criteria on Every Mock Panel Call',
            paragraphs: [
              'Whether interviewing at HubSpot, PostHog, Camunda, or Canonical, hiring panels grade mock role-play calls along nearly identical dimensions: Preparation & Hypothesis, Discovery Depth, Technical Credibility, Executive Control (time/agenda), and Dated Next Steps.'
            ]
          }
        ],
        keyTakeaways: [
          'Always verify the clock at Minute 20, confirm 3 concrete next steps with owners, and send a mock follow-up email within 2 hours of finishing the interview.'
        ],
        terms: [
          {
            term: 'Executive Presence',
            definition: 'Projecting calm preparedness, concise clarity, structured listening, and willingness to push back respectfully under pressure.',
            example: 'Slowing your speaking cadence during an objection rather than rambling nervously.'
          }
        ],
        sideNotes: [
          {
            title: 'Playbook: The Post-Interview Recap',
            kind: 'playbook',
            body: 'After a mock panel call, send the exact follow-up email you would send a real VP — hiring managers LOVE that closing touch.'
          }
        ]
      },
      {
        id: 'w17-l3',
        title: 'Your Final Capstone Strategy: Landing the Offer',
        readTime: '9 min',
        summary: 'Execute a targeted outbound application sprint matching your strongest portfolio spikes to top SaaS hiring teams.',
        sections: [
          {
            heading: 'Quality Over Spray-and-Pray',
            paragraphs: [
              'Instead of firing 200 generic resumes into job portals, spend 45 minutes tailoring one portfolio brief to each top-10 target company (PostHog, HubSpot, Camunda, Canonical, TestGorilla, Teramind) and message the CS hiring manager directly with one insight about their onboarding or technical stack.'
            ]
          }
        ],
        keyTakeaways: [
          'Tailoring a single 1-page First-90-Day plan for your dream company beats 50 generic applications.'
        ],
        terms: [
          {
            term: '30-60-90 First-Role Plan',
            definition: 'A 1-page onboarding plan showing a hiring manager how you will Learn (Day 30), Execute (Day 60), and Compound/Improve Playbooks (Day 90).',
            example: 'Shows immediate readiness and minimal ramp time.'
          }
        ],
        sideNotes: [
          {
            title: 'Congratulations — Export Your Portfolio!',
            kind: 'field-tip',
            body: 'Head over to the Portfolio Hub in the sidebar once you finish your capstone to download your complete Markdown portfolio bundle.'
          }
        ]
      }
    ],
    caseStudy: {
      id: 'cs-w17',
      company: 'PostHog',
      roleTitle: 'Final Capstone — Technical CSM Panel Loop',
      title: 'The Full-Cycle Panel: Kickoff + Technical Outage + Executive Renewal Defense',
      difficulty: 'Executive',
      businessModel: 'Capstone synthesis uniting commercial storytelling, API/SQL debugging, health modeling, AI workflows, and executive presence across modern developer SaaS.',
      scenario: [
        'You have reached the final executive panel round for a Senior Technical CSM role ($140k–$165k OTE + equity). You have 45 minutes with a VP of CS, a Staff Solutions Engineer, and an AE.',
        'Your prompt: inherit a $120k developer account (StackMetrics) experiencing (1) onboarding stalls after an incomplete SSO launch, (2) a sudden spike in HTTP 429 ingestion errors, and (3) a skeptical CFO asking why renewal shouldn’t drop to a free open-source self-host.'
      ],
      metrics: [
        { label: 'Target Account ARR', value: '$120,000', note: 'Final panel case' },
        { label: 'SSO Launch Status', value: 'Stalled (Day 38)', note: 'Entity ID mismatch' },
        { label: 'API Status Code', value: 'HTTP 429', note: 'Burst cron traffic' },
        { label: 'CFO Proposal', value: 'Free Self-Host?', note: 'Hidden SRE cost trap' }
      ],
      stakeholders: [
        { name: 'VP of Customer Success', role: 'Hiring Manager', priority: 'Tests structured leadership, GRR/NRR judgment & calm pacing', sentiment: 'Evaluating' },
        { name: 'Staff Solutions Engineer', role: 'Technical Panelist', priority: 'Tests real API/SSO/429 diagnosis without bluffing', sentiment: 'Evaluating' },
        { name: 'Enterprise AE', role: 'Commercial Panelist', priority: 'Tests Sales-CS alliance & expansion/renewal maturity', sentiment: 'Evaluating' }
      ],
      jdSkillsTested: [
        'Full-cycle CS + TCS mastery across Weeks 1–16',
        'Calm executive presence across mixed technical/commercial panel',
        'Honest total-cost comparison (managed SaaS vs. self-host SRE labor)',
        'Crisp 30-day action plan & follow-up ownership'
      ],
      questions: [
        'How do you sequence your 45-minute panel presentation so every persona hears their exact top priority addressed?',
        'How do you explain the hidden SRE/hosting/maintenance cost of "free self-hosting" respectfully to the CFO?',
        'What concrete technical checks close the SSO stall and HTTP 429 loop inside 72 hours?'
      ],
      idealApproach: [
        'Open with a 2-minute Executive TL;DR: stabilize technical trust in 72 hrs (SSO Entity ID + /batch/ backoff) → prove ROI against self-host maintenance TCO → confirm multi-year managed renewal.',
        'Self-host TCO math: running ClickHouse/Kafka/backups/upgrades internally consumes ~0.5 FTE senior SRE (~$90k–$110k/yr labor) plus AWS compute — erasing "free" savings immediately.'
      ]
    },
    rolePlay: {
      id: 'rp-w17',
      title: 'Final Capstone Panel Question: "Why Not Self-Host for Free?"',
      company: 'PostHog',
      persona: 'Panel VP of CS & Skeptical CFO',
      objective: 'Synthesize technical honesty, calm pacing, and sharp TCO business logic in one cohesive capstone answer.',
      brief: 'Minute 31 of your final panel interview. The interviewer leans back and fires the hardest objection.',
      steps: [
        {
          id: 'rp17-s1',
          speaker: 'Hiring Panel (CFO Persona)',
          role: 'Final Round Evaluator',
          message: 'Your open-source edition is free on GitHub. Why should I sign a $120,000 managed SaaS renewal instead of telling two of my engineers to self-host it next weekend?',
          contextHint: 'Acknowledge the legitimate open-source option cleanly, then unpack real SRE labor + scaling/upgrade TCO and offer a technical sizing review.',
          choices: [
            {
              label: 'Validate open-source + quantify realistic SRE/infra TCO',
              quality: 'strong',
              responsePreview: 'Great question — our open-source codebase is genuinely free, and if a team wants full DIY control, that’s a valid path. The decision comes down to total cost of ownership: at your event volume, maintaining HA ClickHouse/Postgres, upgrades, security patches, and AWS storage reliably consumes roughly half an SRE (~$90k–$110k/yr loaded) plus ~$25k+ infra — and pulls engineers off your core product roadmap. Happy to walk through a neutral TCO worksheet with your VP of Engineering so you choose the lowest real cost.',
              feedback: 'Outstanding capstone response: confident, honest, respectful of open-source roots, and grounded in sharp engineering + financial realism.',
              customerReaction: 'That is the cleanest, least defensive answer we’ve heard in this hiring loop. Welcome aboard!'
            },
            {
              label: 'Claim the open-source version is basically broken',
              quality: 'weak',
              responsePreview: 'The open-source version is really buggy and lacks support — nobody serious actually succeeds self-hosting it.',
              feedback: 'Attacking your own company’s open-source product destroys instant credibility with developer-first panels like PostHog or Canonical.',
              customerReaction: 'Wait — I thought your company prided itself on open-source transparency?'
            }
          ]
        }
      ],
      debriefPoints: [
        'Respect open-source strengths while illuminating true infra + SRE maintenance TCO.',
        'Close every loop with a neutral worksheet or verifiable technical plan — never hype.'
      ]
    },
    assignment: {
      id: 'assign-w17',
      title: 'Final Capstone CS Portfolio & 30-60-90 First-Role Plan',
      deliverableType: 'Capstone Career Package',
      estimatedTime: '90 min',
      brief: 'Finalize your job-ready CS Portfolio executive summary and write a tailored 30-60-90 Day Plan for your #1 target company (PostHog, HubSpot, Camunda, Canonical, TestGorilla, or Teramind).',
      requirements: [
        'Include links/summaries to your 4 strongest completed artifacts from Weeks 1–16.',
        'Detail Learn (Days 1–30), Execute (Days 31–60), and Scale/Improve (Days 61–90) goals for your target role.',
        'Include a 100-word direct outreach note to the hiring manager.'
      ],
      rubric: [
        'Tailored specifically to the target SaaS company’s real business model',
        'Blends technical credibility with commercial NRR/GRR fluency',
        'Ready to export from Portfolio Hub and share immediately'
      ],
      template: `# Final Capstone: Technical CS Portfolio & 30-60-90 Plan

## Target Company & Role
- Company: [e.g., PostHog / HubSpot / Camunda / Canonical / TestGorilla]
- Role: Technical Customer Success Manager

## Top 4 Highlighted Portfolio Artifacts
1. 30-60-90 Mutual Success Plan (Week 2)
2. Weighted Health Score & Red Override Model (Week 4)
3. API / SQL Troubleshooting Runbook (Weeks 10 & 13)
4. 6-Slide QBR & TCO Renewal Proposal (Weeks 6 & 15)

## First 90 Days in Role
- Days 1–30 (Learn): Shadow 10 calls, audit top 15 accounts, complete product/API labs
- Days 31–60 (Execute): Own active onboarding & renewal reviews; ship 1 VoC memo
- Days 61–90 (Compound): Build 1 reusable AI/health automation saving team hours

## Direct Hiring Manager Note (<100 words)
...`,
      portfolioTip: 'Click "Portfolio Hub" in the left navigation to export your entire finished 17-week TCS Portfolio as a clean Markdown file!'
    }
  }
];
