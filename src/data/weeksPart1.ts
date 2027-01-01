import { WeekModule } from '../types/course';

export const weeksPart1: WeekModule[] = [
  {
    week: 1,
    title: 'Introduction to Digital Marketing',
    shortTitle: 'Intro to Digital Marketing',
    subtitle: 'Inbound vs. Outbound, Pillars, Buyer Personas, Purchase Journey & AI Agents',
    track: 'Foundations',
    icon: 'compass',
    accentColor: 'border-t-emerald-500',
    iconBg: 'bg-emerald-50',
    iconText: 'text-emerald-700',
    accentHex: '#10B981',
    primaryCompany: 'RD Station',
    lessons: [
      {
        id: 'm1-l1',
        title: 'Digital Marketing, Inbound vs. Outbound & The Core Pillars',
        readTime: '9 min',
        summary: 'Understand how modern Digital Marketing works end-to-end, why Inbound outperforms interruption tactics, and how AI reshapes marketing operations.',
        sections: [
          {
            heading: 'What Digital Marketing Actually Solves',
            paragraphs: [
              'Digital Marketing is the practice of attracting, engaging, converting, nurturing, and retaining customers across connected online channels—search engines, social platforms, email, messaging apps like WhatsApp, websites, and paid media. Unlike traditional advertising where success is guessed, digital marketing lets you measure every impression, click, lead, and dollar of revenue.',
              'RD Station’s foundational study plan organizes Digital Marketing around a continuous growth engine: Attraction → Conversion → Relationship → Sales → Analysis. When any link breaks—for instance, driving high traffic without a landing page or capturing leads with no follow-up—budget leaks out immediately.',
            ],
            bullets: [
              'Attraction: Pull the right audience in using SEO, content, social networks, and targeted ads.',
              'Conversion: Turn anonymous visitors into identified contacts (leads) via valuable offers and forms.',
              'Relationship: Educate and build trust automatically through email, WhatsApp, and direct messages.',
              'Sales: Deliver qualified, sales-ready opportunities to the commercial team with full context.',
              'Analysis: Measure funnel conversion rates, CAC, LTV, and ROI to double down on what works.',
            ],
          },
          {
            heading: 'Inbound Marketing vs. Outbound Marketing',
            paragraphs: [
              'Outbound Marketing pushes your message outward to broad audiences who did not ask for it—billboards, cold calls, TV spots, and interruptive banner ads. Inbound Marketing earns attention by publishing genuinely helpful content that answers questions people are already searching for.',
            ],
            table: {
              headers: ['Dimension', 'Inbound Marketing', 'Outbound Marketing'],
              rows: [
                ['How attention is won', 'Earned through search, content & value', 'Bought through interruption & reach'],
                ['Cost over time', 'Compounds lower CPL as assets rank', 'Stops immediately when spend pauses'],
                ['Audience intent', 'High — actively researching solutions', 'Low to medium — interrupted mid-task'],
                ['Best used for', 'Education, trust & long-term pipeline', 'Product launches, ABM & fast testing'],
              ],
            },
          },
          {
            heading: 'How People + AI Agents Hit Goals Together',
            paragraphs: [
              'Modern marketing teams combine human strategic judgment with AI agents that research audiences, repurpose content across channels, draft variations, and trigger automated follow-ups. Humans own positioning, brand taste, ethics, and customer empathy—while AI multiplies execution speed.',
            ],
          },
        ],
        keyTakeaways: [
          'Think of Digital Marketing as a connected 5-stage system, not isolated social media posts.',
          'Inbound and Outbound complement each other: Inbound compounds long-term ROI while Outbound accelerates speed.',
          'Every campaign starts with measurable goals before selecting channels or tools.',
        ],
        terms: [
          {
            term: 'Inbound Marketing',
            definition: 'A pull methodology that attracts customers through helpful content, SEO, and tailored experiences instead of interruption ads.',
            example: 'Publishing a free ROI checklist that ranks on Google and captures email subscribers.',
          },
          {
            term: 'Lead',
            definition: 'A visitor who voluntarily shares contact details (such as email or WhatsApp number) in exchange for value.',
            example: 'A founder downloading your 2027 marketing calendar template.',
          },
          {
            term: 'CPL (Cost Per Lead)',
            definition: 'Total marketing spend required to generate one new lead.',
            formula: 'Campaign Spend ÷ Total Leads Generated',
            example: '$500 spent yielding 100 leads equals a $5.00 CPL.',
          },
        ],
        sideNotes: [
          {
            title: 'RD Station Origin Note',
            body: 'In the original Portuguese curriculum ("Curso de Marketing Digital Gratuito"), RD Station emphasizes "Novo Inbound Marketing"—pairing classic Inbound pillars with WhatsApp, CRM alignment, and AI agents.',
            kind: 'field-tip',
          },
          {
            title: 'Career Insight',
            body: 'Hiring managers immediately spot beginners who list "posting on Instagram" as strategy. Always frame your work around the full Attraction → Conversion → Relationship → Sales loop.',
            kind: 'jd-insight',
          },
        ],
      },
      {
        id: 'm1-l2',
        title: 'Buyer Personas & The Purchase Journey (With 3 Real Examples)',
        readTime: '10 min',
        summary: 'Replace vague demographics with research-backed Buyer Personas and map every touchpoint across the 4-stage Purchase Journey.',
        sections: [
          {
            heading: 'Target Audience vs. Buyer Persona',
            paragraphs: [
              'A target audience is a broad segment (e.g., "small business owners aged 25–45"). A Buyer Persona is a concrete, semi-fictional profile of your ideal customer built from interviews, CRM notes, support questions, and search behavior. Personas help you write headlines that feel like mind-reading.',
            ],
            table: {
              headers: ['Persona Example', 'Role & Context', 'Core Pain Point', 'Preferred Channels'],
              rows: [
                ['Maya (B2B SaaS)', 'Head of Growth at a 40-person fintech', 'High ad spend, low lead-to-demo conversion', 'LinkedIn, newsletters, YouTube tutorials'],
                ['Carlos (Local Service)', 'Owner of a multi-site dental clinic', 'Empty weekday slots & slow WhatsApp replies', 'Google Search, Instagram, WhatsApp'],
                ['Elena (E-Commerce)', 'Founder of a sustainable skincare brand', 'Rising Meta CPMs & weak repeat orders', 'TikTok, Meta Ads, Email/SMS flows'],
              ],
            },
          },
          {
            heading: 'The 4 Stages of the Purchase Journey',
            paragraphs: [
              'Buyers rarely purchase on the very first visit. Understanding which stage a reader sits in stops you from pitching a hard sales demo to someone still diagnosing their problem.',
            ],
            steps: [
              { title: '1. Learning & Discovery', detail: 'The buyer notices a symptom ("Why is my website getting visitors but zero sales?"). Give them jargon-free education.' },
              { title: '2. Problem Recognition', detail: 'They name the problem clearly ("We have a conversion rate and follow-up problem"). Offer checklists, audits, and frameworks.' },
              { title: '3. Consideration of Solution', detail: 'They compare methods and tools ("Should we hire an agency or use marketing automation?"). Share comparisons and case studies.' },
              { title: '4. Purchase Decision', detail: 'They choose a vendor. Deliver demos, ROI calculators, testimonials, and clear onboarding expectations.' },
            ],
          },
        ],
        keyTakeaways: [
          'Build 1–3 focused personas using real customer objections, not assumptions.',
          'Never skip early-stage discovery content—most of your addressable market is not ready to buy today.',
          'Every piece of content, ad, and email should target one specific persona and one journey stage.',
        ],
        terms: [
          {
            term: 'Buyer Persona',
            definition: 'A research-backed profile representing your ideal customer’s goals, objections, daily tools, and buying triggers.',
            example: '“Maya, 34, Growth Lead struggling to prove marketing ROI to her CFO.”',
          },
          {
            term: 'Purchase Journey',
            definition: 'The progression a buyer moves through from discovering a problem to deciding on a specific solution.',
            example: 'Searching “why are leads dropping off” → reading a guide → comparing platforms → booking a demo.',
          },
          {
            term: 'ICP (Ideal Customer Profile)',
            definition: 'Company-level traits (industry, headcount, budget, tech stack) describing the best-fit B2B accounts.',
            example: 'B2B SaaS firms with 20–200 employees and at least 2 sales reps.',
          },
        ],
        sideNotes: [
          {
            title: 'Common Mistake',
            body: 'Skip fluff details like "drinks oat milk on Saturdays" unless you sell coffee. Focus on triggers, fears, objections, and exact words customers use in Google search.',
            kind: 'warning',
          },
        ],
      },
      {
        id: 'm1-l3',
        title: 'Structuring Your Marketing Operation & AI Workflow Readiness',
        readTime: '8 min',
        summary: 'Design a lean marketing operating cadence—roles, goals, sprint rituals, and practical AI copilots for solo marketers and teams.',
        sections: [
          {
            heading: 'Start Lean, Systematize Early',
            paragraphs: [
              'You do not need a 12-person department to execute world-class Digital Marketing. A solo founder or junior marketer succeeds by documenting repeatable weekly routines: Monday analytics review, Tuesday–Wednesday content/campaign creation, Thursday conversion optimization & nurturing, and Friday sales sync.',
            ],
            bullets: [
              'Define 1 North Star goal per quarter (e.g., 250 MQLs or $40k attributed pipeline).',
              'Maintain a single shared content & campaign calendar.',
              'Document winning playbooks as simple checklists so execution scales with AI agents or new hires.',
            ],
          },
          {
            heading: 'How to Use AI Agents Responsibly in Your Operation',
            paragraphs: [
              'Feed your Buyer Persona and Brand Tone of Voice into your AI assistant as persistent context. Let AI draft first versions of outlines, ad hooks, email variants, and research summaries—then apply human fact-checking and strategic prioritization before publishing.',
            ],
          },
        ],
        keyTakeaways: [
          'Process beats hustle: a simple weekly rhythm consistently outperforms sporadic campaign bursts.',
          'Always anchor AI output to your real Buyer Persona and verified data.',
        ],
        terms: [
          {
            term: 'North Star Metric',
            definition: 'The single primary metric that best captures core value delivered and drives sustainable growth.',
            example: 'Monthly Sales-Qualified Leads (SQLs) or attributed recurring revenue.',
          },
          {
            term: 'Marketing Operations (MOps)',
            definition: 'The systems, data hygiene, automation tools, and processes that keep marketing running reliably.',
            example: 'Ensuring every lead form routes cleanly into the CRM with UTM source tags.',
          },
        ],
        sideNotes: [
          {
            title: '2027 Readiness Tip',
            body: 'Build a reusable "Context Card" containing your persona, product benefits, banned clichés, and top 3 proof points so every AI prompt produces consistent, on-brand drafts.',
            kind: 'playbook',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-1',
      company: 'RD Station',
      roleTitle: 'Digital Marketing Analyst',
      title: 'Turning an Outbound-Heavy SaaS Into an Inbound Growth Engine',
      difficulty: 'Foundational',
      businessModel: 'B2B Marketing Automation & CRM SaaS (SMB & Mid-Market)',
      scenario: [
        'GreenPulse Cloud, a B2B inventory platform for retail chains, spends $18,000/month on cold calling and generic banner ads. Lead volume looks healthy (450 raw contacts/month), yet Sales closes only 9 deals/month because prospects have no prior trust or understanding of the product.',
        'Leadership hired you to build the company’s first Inbound Marketing foundation in 60 days—without shutting down short-term revenue.',
      ],
      metrics: [
        { label: 'Monthly Ad Spend', value: '$18,000', note: '100% outbound & broad ads' },
        { label: 'Raw Leads / Mo', value: '450', note: 'Low buying intent' },
        { label: 'Closed Deals / Mo', value: '9', note: '2.0% lead-to-close rate' },
        { label: 'Target CPL', value: '≤ $25', note: 'Inbound blend goal' },
      ],
      stakeholders: [
        { name: 'Laura Mendes', role: 'VP of Marketing', priority: 'Build compounding organic pipeline', sentiment: 'Supportive' },
        { name: 'Daniel Brooks', role: 'Head of Sales', priority: 'Keep calendar full with qualified buyers', sentiment: 'Skeptical of slow SEO' },
        { name: 'Priya Nair', role: 'CEO', priority: 'Lower CAC within 2 quarters', sentiment: 'Results-focused' },
      ],
      jdSkillsTested: ['Inbound vs. Outbound Strategy', 'Buyer Persona Research', 'Purchase Journey Mapping', 'Stakeholder Alignment'],
      questions: [
        'Draft one primary Buyer Persona for GreenPulse Cloud including pain points, objections, and buying triggers.',
        'Map one concrete content or offer asset to each of the 4 Purchase Journey stages.',
        'How would you split the $18,000 budget during the 60-day transition so Sales does not lose momentum?',
      ],
      idealApproach: [
        'Never cut 100% of outbound on Day 1—shift 25–30% into Inbound assets + high-intent search immediately while optimizing outbound targeting.',
        'Interview the last 10 closed-won and closed-lost deals to ground the persona in real objections.',
        'Commit to transparent funnel metrics (MQLs, SQL conversion rate, and CPL) every Monday with Sales.',
      ],
    },
    assignment: {
      id: 'dm-as-1',
      title: 'Buyer Persona & 4-Stage Purchase Journey Blueprint',
      deliverableType: 'Strategy One-Pager',
      estimatedTime: '45 min',
      brief: 'Create a complete, interview-ready Buyer Persona and Purchase Journey map for either a real brand you admire, your own business, or GreenPulse Cloud from the case study.',
      requirements: [
        'Complete 1 detailed Buyer Persona (Role, Goals, Top 3 Pain Points, Objections, Search Queries, Preferred Channels).',
        'Map all 4 Purchase Journey stages with 1 content idea and 1 primary CTA per stage.',
        'Outline a lean weekly marketing operating rhythm showing where AI helps and where a human reviews.',
      ],
      rubric: [
        'Persona is specific and problem-led (no generic fluff).',
        'All 4 journey stages match buyer intent accurately.',
        'Includes concrete Inbound vs. Outbound rationale.',
        'Clear weekly operating cadence included.',
      ],
      template: `# Buyer Persona & Purchase Journey Blueprint\n\n## Brand / Business\n- Name & Offering:\n- North Star Metric:\n\n## Primary Buyer Persona\n- Name & Role:\n- Core Goal:\n- Top 3 Pain Points:\n  1. \n  2. \n  3. \n- Common Buying Objections:\n- Channels Used Daily:\n\n## 4-Stage Purchase Journey\n| Stage | Buyer Question | Content / Offer Idea | Primary CTA |\n| --- | --- | --- | --- |\n| Learning & Discovery | | | |\n| Problem Recognition | | | |\n| Consideration | | | |\n| Decision | | | |\n\n## Weekly Operating Rhythm\n- Monday:\n- Tuesday–Wednesday:\n- Thursday:\n- Friday:\n`,
      portfolioTip: 'Attach this one-pager as Project #1 in your marketing portfolio—hiring managers love seeing customer empathy before tactics.',
    },
  },
  {
    week: 2,
    title: 'Attraction: Channels',
    shortTitle: 'Attraction: Channels',
    subtitle: 'Website & Blog, SEO, Backlinks, Social Networks, Paid Media & Channel Prioritization',
    track: 'Attraction',
    icon: 'megaphone',
    accentColor: 'border-t-teal-500',
    iconBg: 'bg-teal-50',
    iconText: 'text-teal-700',
    accentHex: '#14B8A6',
    primaryCompany: 'Semrush',
    lessons: [
      {
        id: 'm2-l1',
        title: 'Owned Media: Websites, Blogs & Compounding SEO Traffic',
        readTime: '9 min',
        summary: 'Why social feeds are rented land, how a blog builds long-term authority, and the 3 pillars of SEO (Technical, On-Page, Off-Page & Backlinks).',
        sections: [
          {
            heading: 'Owned vs. Rented vs. Paid Channels',
            paragraphs: [
              'Algorithms change overnight. If 100% of your leads rely on Instagram or TikTok, a reach drop can stall your entire business. Sustainable marketers treat social platforms as discovery spokes that drive people back to Owned Media—your website, blog, email list, and WhatsApp contacts.',
            ],
            table: {
              headers: ['Channel Type', 'Examples', 'Control Level', 'Speed to Traffic'],
              rows: [
                ['Owned Media', 'Website, Blog, Email List, WhatsApp Opt-ins', 'High (you own the asset)', 'Slow–Medium (compounds)'],
                ['Earned Media', 'SEO Backlinks, Press, Customer Shares', 'Medium (built by trust)', 'Medium–Slow'],
                ['Paid Media', 'Google Search Ads, Meta Ads, LinkedIn Ads', 'High while paying', 'Immediate'],
              ],
            },
          },
          {
            heading: 'SEO & Backlinks Explained Simply',
            paragraphs: [
              'Search Engine Optimization (SEO) helps your pages rank when people search for solutions on Google or YouTube. Backlinks—links from other reputable websites pointing to yours—act as editorial votes of confidence that boost your domain authority and rankings.',
            ],
            bullets: [
              'On-Page SEO: Clear H1/H2 structure, intent-matching titles, internal links, and helpful depth.',
              'Technical SEO: Fast mobile load speed, clean URLs, HTTPS, crawlable sitemap, and zero broken links.',
              'Off-Page SEO (Backlinks): Original data studies, guest articles, digital PR, and shareable free tools.',
            ],
          },
        ],
        keyTakeaways: [
          'Always move rented social attention onto owned channels (website, email, WhatsApp).',
          'Quality backlinks from relevant industry sites beat hundreds of spammy directory links.',
        ],
        terms: [
          {
            term: 'Backlink',
            definition: 'An inbound hyperlink from an external website pointing to one of your pages—a core Google trust signal.',
            example: 'An industry newsletter linking to your original 2027 marketing benchmark guide.',
          },
          {
            term: 'Organic Traffic',
            definition: 'Visitors arriving from unpaid search engine results rather than paid advertisements.',
            example: 'Someone searching “email marketing checklist” and clicking your blog post.',
          },
          {
            term: 'Domain Authority (DA)',
            definition: 'A relative score (0–100) predicting how easily a website can rank based on its backlink profile quality.',
            example: 'Earning a backlink from a DA 75 trade blog boosts rankings more than ten DA 10 sites.',
          },
        ],
        sideNotes: [
          {
            title: 'Field Tip',
            body: 'Before writing a single blog post, check Google’s first page for that query. If the results are all tools or videos instead of articles, match the format Google already rewards.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm2-l2',
        title: 'Social Networks, Content Calendars & Paid Media (Ad Library)',
        readTime: '9 min',
        summary: 'Match platforms to your persona, build a repeatable social media calendar, and spy ethically on competitor ads using the Meta Ad Library.',
        sections: [
          {
            heading: 'Match Your Social Platform to the Buyer',
            paragraphs: [
              'Do not try to post everywhere on Day 1. Master one primary channel where your persona already spends time, plus one repurposing channel.',
            ],
            bullets: [
              'LinkedIn: Best for B2B SaaS, consulting, career authority, and enterprise decision-makers.',
              'Instagram & TikTok: Best for visual brands, local businesses, D2C products, and short-form education.',
              'YouTube: Best for high-intent search tutorials, comparisons, and long-term trust building.',
            ],
          },
          {
            heading: 'Paid Media & Ethical Competitor Research via Ad Library',
            paragraphs: [
              'Paid Media (Google Search Ads, Meta Ads, LinkedIn Ads, TikTok Ads) buys instant visibility and rapid message testing. Before spending $1, open the free Meta Ad Library to study active competitor ads—ads running continuously for 60+ days are usually profitable winners worth learning from.',
            ],
          },
        ],
        keyTakeaways: [
          'Pick channels by persona fit and team capacity—depth beats scattered presence.',
          'Use the Meta Ad Library to spot proven hooks, offers, and creative formats before launching paid tests.',
        ],
        terms: [
          {
            term: 'CTR (Click-Through Rate)',
            definition: 'Percentage of people who click an ad, link, or search result after seeing it.',
            formula: '(Clicks ÷ Impressions) × 100',
            example: '150 clicks from 10,000 impressions = 1.5% CTR.',
          },
          {
            term: 'CPC (Cost Per Click)',
            definition: 'Average price paid each time someone clicks your paid advertisement.',
            formula: 'Ad Spend ÷ Total Clicks',
            example: '$200 spend generating 100 clicks = $2.00 CPC.',
          },
          {
            term: 'Meta Ad Library',
            definition: 'A free public database showing active ads running across Facebook and Instagram for any brand.',
            example: 'Filtering competitor ads by longevity to see which hooks survive testing.',
          },
        ],
        sideNotes: [
          {
            title: '2027 Social Calendar Tip',
            body: 'Structure a simple 4-pillar calendar: 40% Educational How-Tos, 25% Proof & Case Studies, 20% Point-of-View/Opinions, 15% Direct Offers.',
            kind: 'playbook',
          },
        ],
      },
      {
        id: 'm2-l3',
        title: 'Channel Prioritization Matrix (Interactive Lab)',
        readTime: '7 min',
        summary: 'Use the ICE scoring model—Impact, Confidence, Effort—to choose your top acquisition channels objectively instead of chasing hype.',
        sections: [
          {
            heading: 'Stop Guessing Which Channel Comes First',
            paragraphs: [
              'RD Station’s Channel Prioritization spreadsheet solves the #1 beginner trap: spreading a small budget too thinly across six channels. Score every channel from 1–10 on Impact, Confidence, and Ease (inverse of effort), then launch the top 2 first.',
            ],
          },
        ],
        keyTakeaways: [
          'Prioritize 2 core channels for 90 days before expanding to channel #3.',
          'Pair one fast channel (Paid Search/Social) with one compounding channel (SEO/YouTube) when budget allows.',
        ],
        terms: [
          {
            term: 'ICE Score',
            definition: 'A prioritization formula multiplying or averaging Impact, Confidence, and Ease (1–10 each).',
            formula: '(Impact + Confidence + Ease) ÷ 3',
            example: 'SEO (I:9, C:8, E:5) scores 7.3 — strong priority for compounding traffic.',
          },
        ],
        sideNotes: [
          {
            title: 'Try It Live',
            body: 'Use the interactive Channel Prioritizer below to test your own scores and watch the top acquisition channels rank automatically.',
            kind: 'field-tip',
          },
        ],
        embeddedLab: 'channel-matrix',
      },
    ],
    caseStudy: {
      id: 'dm-cs-2',
      company: 'Semrush',
      roleTitle: 'Growth & Acquisition Specialist',
      title: 'Choosing the Right 2 Channels on a $3,000/Month Budget',
      difficulty: 'Foundational',
      businessModel: 'SEO & Digital Marketing Intelligence SaaS',
      scenario: [
        'BrightDesk, a new scheduling tool for independent fitness trainers, tries to run LinkedIn Ads, TikTok daily videos, a blog, Google Ads, podcasts, and cold email simultaneously with only 1 marketer and $3,000/month.',
        'After 90 days, traffic is flat, zero channels achieved consistency, and the founder is frustrated.',
      ],
      metrics: [
        { label: 'Monthly Budget', value: '$3,000', note: 'Total media + tools' },
        { label: 'Active Channels', value: '6', note: 'Spread too thin' },
        { label: 'Monthly Signups', value: '14', note: '$214 CAC (unsustainable)' },
        { label: 'Team Capacity', value: '1 marketer', note: '25 hrs/week execution' },
      ],
      stakeholders: [
        { name: 'Tomás Rivera', role: 'Founder', priority: 'Hit 60 signups/month in Q2', sentiment: 'Anxious' },
        { name: 'Hannah Cole', role: 'Solo Marketer', priority: 'Cut busywork & focus on winners', sentiment: 'Overwhelmed' },
      ],
      jdSkillsTested: ['Channel Prioritization', 'SEO vs. Paid Trade-offs', 'Social Calendar Design', 'Budget Allocation'],
      questions: [
        'Which 2 channels should BrightDesk keep, and which 4 should pause immediately? Justify with ICE scores.',
        'Outline one high-intent Google Search keyword cluster AND one Instagram/YouTube content pillar.',
        'How will BrightDesk use the Meta Ad Library before investing its paid budget?',
      ],
      idealApproach: [
        'Pause LinkedIn (wrong buyer persona) and Podcasts (too slow) immediately.',
        'Focus on Instagram/Reels (where trainers live) + SEO/YouTube long-tail guides + targeted Meta retargeting.',
        'Reallocate 60% of budget into fast creative testing and 40% into compounding owned blog/lead-magnet assets.',
      ],
    },
    assignment: {
      id: 'dm-as-2',
      title: 'Channel Prioritization Matrix & 30-Day Media Mix',
      deliverableType: 'Channel Strategy Sheet',
      estimatedTime: '45 min',
      brief: 'Evaluate 6 acquisition channels using the ICE framework, select your top 2 primary channels, and draft a 30-day calendar.',
      requirements: [
        'Score 6 channels on Impact, Confidence, and Ease (1–10).',
        'Explain why the #1 and #2 winners fit your Buyer Persona.',
        'Include 12 scheduled posts/actions (3 per week for 4 weeks) across your chosen channels.',
        'Document 2 competitor ad observations gathered from the Meta Ad Library.',
      ],
      rubric: [
        'Objective prioritization scores with clear reasoning.',
        'Mix balances short-term testing with owned media.',
        'Actionable 4-week calendar ready to execute.',
      ],
      template: `# Channel Prioritization & 30-Day Media Plan\n\n## ICE Scoring Table\n| Channel | Impact (1-10) | Confidence (1-10) | Ease (1-10) | Score | Decision |\n| --- | :---: | :---: | :---: | :---: | --- |\n| SEO & Blog | | | | | |\n| YouTube | | | | | |\n| LinkedIn | | | | | |\n| Instagram / TikTok | | | | | |\n| Google Search Ads | | | | | |\n| Meta Paid Ads | | | | | |\n\n## Top 2 Chosen Channels & Why\n1. \n2. \n\n## Competitor Ad Library Insights\n- Observation 1:\n- Observation 2:\n\n## 30-Day Action Plan (Weeks 1–4)\n- Week 1:\n- Week 2:\n- Week 3:\n- Week 4:\n`,
      portfolioTip: 'Export screenshots of your ICE scoring from the Interactive Lab alongside this sheet to showcase analytical rigor.',
    },
  },
  {
    week: 3,
    title: 'Attraction: Content',
    shortTitle: 'Attraction: Content',
    subtitle: 'Content Strategy, Buyer Journey (ToFu/MoFu/BoFu), Tone of Voice, Keywords & Bio Link',
    track: 'Attraction',
    icon: 'pen',
    accentColor: 'border-t-sky-500',
    iconBg: 'bg-sky-50',
    iconText: 'text-sky-700',
    accentHex: '#0EA5E9',
    primaryCompany: 'HubSpot',
    lessons: [
      {
        id: 'm3-l1',
        title: 'The Power of Content Mapped to ToFu, MoFu & BoFu',
        readTime: '9 min',
        summary: 'Design content ecosystems that educate strangers, earn authority mid-funnel, and close high-intent buyers without sounding pushy.',
        sections: [
          {
            heading: 'Matching Content Formats to Funnel Stages',
            paragraphs: [
              'Great content is not viral trivia—it is useful media engineered to move a specific persona one step closer to trusting you.',
            ],
            table: {
              headers: ['Funnel Stage', 'Buyer Mindset', 'Best Formats', 'Success Metric'],
              rows: [
                ['ToFu (Awareness)', 'Needs quick clarity on a problem', 'Short videos, carousels, “What is” blogs', 'Reach, CTR, organic visits'],
                ['MoFu (Consideration)', 'Weighing solutions & frameworks', 'Guides, checklists, webinars, templates', 'Lead conversions, watch time'],
                ['BoFu (Decision)', 'Picking a vendor or product', 'Case studies, demos, comparisons, ROI calculators', 'Demo requests, sales pipeline'],
              ],
            },
          },
          {
            heading: 'Your Bio Link Hub: Turning Social Attention Into Action',
            paragraphs: [
              'RD Station’s practical lesson highlights the Bio Link page—a clean, mobile-first hub uniting your #1 lead magnet, flagship content, WhatsApp contact, and top offer so social visitors never hit a dead end.',
            ],
          },
        ],
        keyTakeaways: [
          'Follow the 80/20 rule: 80% pure education and proof, 20% direct conversion asks.',
          'Always connect social profiles to a focused Bio Link page with 3–5 clear actions max.',
        ],
        terms: [
          {
            term: 'ToFu / MoFu / BoFu',
            definition: 'Top, Middle, and Bottom of Funnel—stages reflecting whether a buyer is learning, comparing, or ready to buy.',
            example: '“What is CRM?” (ToFu) → “CRM Setup Checklist” (MoFu) → “Book a CRM Demo” (BoFu).',
          },
          {
            term: 'Content Pillar',
            definition: 'A core recurring theme tied directly to your expertise and buyer pain points.',
            example: 'A SaaS brand focusing on 3 pillars: Onboarding, Retention Math, and AI Workflows.',
          },
        ],
        sideNotes: [
          {
            title: 'Repurposing Rule',
            body: 'Create 1 deep weekly pillar (video or guide) and slice it into 4 social posts, 1 email tip, and 1 Bio Link feature asset.',
            kind: 'playbook',
          },
        ],
      },
      {
        id: 'm3-l2',
        title: 'Brand Tone of Voice & High-Engagement Copywriting',
        readTime: '8 min',
        summary: 'Craft a recognizable Tone of Voice guide and hook readers in the first 3 seconds across blogs, social posts, and landing pages.',
        sections: [
          {
            heading: 'Voice vs. Tone',
            paragraphs: [
              'Your brand Voice is your permanent personality (e.g., clear, encouraging, analytical, jargon-free). Your Tone flexes slightly by situation—warm and playful in a social post, calm and precise during a billing outage or executive case study.',
            ],
            bullets: [
              'Write in short, active sentences—cut filler words ruthlessly.',
              'Lead with the customer’s payoff in the very first line (the Hook).',
              'Show concrete examples and numbers instead of vague adjectives like “revolutionary” or “game-changing.”',
            ],
          },
        ],
        keyTakeaways: [
          'A clear 1-page Tone of Voice guide keeps humans and AI writing like one cohesive brand.',
          'Hooks win attention; clarity and proof earn trust.',
        ],
        terms: [
          {
            term: 'Tone of Voice',
            definition: 'The consistent personality, vocabulary, and emotional register a brand uses across all written and spoken content.',
            example: '“Direct, practical, zero corporate jargon—like a helpful senior teammate.”',
          },
        ],
        sideNotes: [
          {
            title: 'AI Quality Gate',
            body: 'Feed 3 examples of your favorite brand writing into your AI prompt and list 5 banned buzzwords so drafts never sound robotic.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm3-l3',
        title: 'Keyword Research & Search Intent Mastery',
        readTime: '9 min',
        summary: 'Identify high-value long-tail keywords using autocomplete, People Also Ask, and SEO tools—organized by true buyer intent.',
        sections: [
          {
            heading: 'The 4 Types of Search Intent',
            paragraphs: [
              'Ranking for the wrong intent wastes traffic. Classify every keyword before creating content.',
            ],
            table: {
              headers: ['Intent Type', 'Example Query', 'Best Asset to Build'],
              rows: [
                ['Informational', '“how to build a marketing funnel”', 'Step-by-step guide or YouTube tutorial'],
                ['Navigational', '“hubspot login”', 'Clean brand/product landing page'],
                ['Commercial', '“best email automation tools 2027”', 'Comparison article with feature table'],
                ['Transactional', '“buy rd station marketing plan”', 'Pricing page or free trial signup'],
              ],
            },
          },
        ],
        keyTakeaways: [
          'New sites win faster by targeting specific long-tail keywords (4+ words) with clear buyer intent.',
          'Always verify search intent on Google or YouTube before picking a title.',
        ],
        terms: [
          {
            term: 'Long-Tail Keyword',
            definition: 'A longer, highly specific search phrase with lower volume but much higher conversion intent and lower competition.',
            example: '“email marketing automation for dental clinics” instead of “email marketing.”',
          },
          {
            term: 'Search Intent',
            definition: 'The real underlying goal behind a user’s search query (learn, compare, navigate, or buy).',
            example: 'Someone searching “X vs Y” wants an honest comparison table, not a generic definition.',
          },
        ],
        sideNotes: [
          {
            title: 'Free Research Workflow',
            body: 'Type your seed topic into Google and YouTube autocomplete, copy 20 suggestions into a sheet, and tag each as ToFu, MoFu, or BoFu.',
            kind: 'playbook',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-3',
      company: 'HubSpot',
      roleTitle: 'Content Marketing Strategist',
      title: 'Building a Keyword-Led Content Engine That Generates Real Demos',
      difficulty: 'Intermediate',
      businessModel: 'Inbound CRM, Marketing Hub & Education-Led Growth',
      scenario: [
        'PulseHR publishes 8 random blog posts every month ("5 Productivity Quotes", "Company Picnic Photos"). Traffic sits at 1,800 visits/month and only 2 demo requests came from the blog all quarter.',
        'You need to overhaul the content roadmap around buyer-journey keywords, a crisp Tone of Voice, and a unified Bio Link hub.',
      ],
      metrics: [
        { label: 'Organic Visits / Mo', value: '1,800', note: 'Mostly irrelevant traffic' },
        { label: 'Quarterly Blog Demos', value: '2', note: '0.03% conversion rate' },
        { label: 'Content Output', value: '8 posts / mo', note: 'No keyword strategy' },
      ],
      stakeholders: [
        { name: 'Claire Bennett', role: 'CMO', priority: 'Tie content directly to demo pipeline', sentiment: 'Urgent' },
        { name: 'Samir Patel', role: 'SEO Lead', priority: 'Focus on commercial & long-tail intent', sentiment: 'Aligned' },
      ],
      jdSkillsTested: ['ToFu/MoFu/BoFu Content Mapping', 'Keyword Research', 'Brand Tone of Voice', 'Conversion Paths'],
      questions: [
        'Propose 3 Content Pillars for PulseHR anchored to HR managers’ real pain points.',
        'Draft 6 keyword-targeted titles (2 ToFu, 2 MoFu, 2 BoFu) with matching CTAs.',
        'Define 4 Tone of Voice rules (2 Do’s, 2 Don’ts) for PulseHR writers.',
      ],
      idealApproach: [
        'Cut vanity lifestyle posts and focus 100% on HR workflows, onboarding compliance, and tool comparisons.',
        'Pair every BoFu article with an interactive calculator or demo CTA and every ToFu article with a downloadable checklist.',
        'Create a clean Bio Link landing hub uniting the top checklist, comparison guide, and demo booking link.',
      ],
    },
    assignment: {
      id: 'dm-as-3',
      title: 'Content Pillar, Keyword Map & Tone of Voice Guide',
      deliverableType: 'Editorial Playbook',
      estimatedTime: '50 min',
      brief: 'Build a complete content strategy doc combining 3 Content Pillars, 9 keyword-mapped articles/videos across the funnel, a Tone of Voice card, and a 4-link Bio Link layout.',
      requirements: [
        '3 distinct Content Pillars mapped to your persona’s pain points.',
        '9 keyword ideas classified by Search Intent and ToFu/MoFu/BoFu stage.',
        'Tone of Voice mini-guide with 3 traits, Do’s/Don’ts, and 1 rewritten hook.',
        'Wireframe of 4 links for your Bio Link hub.',
      ],
      rubric: [
        'Balanced coverage across ToFu, MoFu, and BoFu.',
        'Realistic long-tail keywords with accurate intent labels.',
        'Crisp, human-sounding Tone of Voice examples.',
      ],
      template: `# Content Pillar & Keyword Strategy\n\n## Brand Tone of Voice\n- 3 Core Traits:\n- We ALWAYS:\n- We NEVER:\n\n## 3 Content Pillars\n1. \n2. \n3. \n\n## 9-Topic Keyword Map\n| # | Topic / Title | Target Keyword | Intent | Stage | CTA |\n| :-: | --- | --- | --- | --- | --- |\n| 1 | | | | ToFu | |\n| 2 | | | | ToFu | |\n| 3 | | | | ToFu | |\n| 4 | | | | MoFu | |\n| 5 | | | | MoFu | |\n| 6 | | | | MoFu | |\n| 7 | | | | BoFu | |\n| 8 | | | | BoFu | |\n| 9 | | | | BoFu | |\n\n## Bio Link Hub (4 Priority Links)\n1. \n2. \n3. \n4. \n`,
      portfolioTip: 'This editorial playbook mirrors real HubSpot & SaaS agency take-home assignments—keep it crisp and scannable.',
    },
  },
  {
    week: 4,
    title: 'Conversion',
    shortTitle: 'Conversion',
    subtitle: 'Lead Magnets, High-Converting Landing Pages, Forms, Pop-ups, WhatsApp Capture & Ads',
    track: 'Conversion',
    icon: 'target',
    accentColor: 'border-t-amber-500',
    iconBg: 'bg-amber-50',
    iconText: 'text-amber-700',
    accentHex: '#F59E0B',
    primaryCompany: 'Unbounce',
    lessons: [
      {
        id: 'm4-l1',
        title: 'Conversion Mechanics & Irresistible Lead Magnets',
        readTime: '8 min',
        summary: 'Design high-perceived-value offers that motivate visitors to trade their contact details happily—without gimmicks.',
        sections: [
          {
            heading: 'What Makes Visitors Actually Convert?',
            paragraphs: [
              'Conversion happens when Perceived Value dramatically exceeds Perceived Friction (number of form fields, time required, spam anxiety). A vague “Join our newsletter” button rarely converts above 1%. A specific checklist, calculator, or template solving one urgent task often converts at 15–40%+.',
            ],
            bullets: [
              'Checklists & Swipe Files: Fastest to consume, easiest to produce.',
              'Interactive Calculators & Quizzes: Highest engagement and tailored insight.',
              'Templates & Spreadsheets: Immediate operational payoff (e.g., content calendar).',
              'Mini-Courses & Live Workshops: Deep trust for higher-ticket services.',
            ],
          },
        ],
        keyTakeaways: [
          'Always solve one specific, immediate problem with your lead magnet.',
          'Reduce form friction: ask only for fields you will genuinely use next.',
        ],
        terms: [
          {
            term: 'Conversion Rate (CVR)',
            definition: 'The percentage of visitors who complete a desired action (form submit, signup, WhatsApp click, purchase).',
            formula: '(Conversions ÷ Total Visitors) × 100',
            example: '120 signups from 500 landing page visits = 24% CVR.',
          },
          {
            term: 'Lead Magnet',
            definition: 'A free, high-value resource offered in exchange for a visitor’s email address or WhatsApp contact.',
            example: '“Download the 2027 Paid Ads Audit Checklist (PDF).”',
          },
        ],
        sideNotes: [
          {
            title: 'RD Station Benchmark',
            body: 'RD Station’s conversion module highlights top-performing landing pages with single-focus layouts, bold value headlines, and direct visual mockups—free of top-nav distractions.',
            kind: 'field-tip',
          },
        ],
      },
      {
        id: 'm4-l2',
        title: 'High-Converting Landing Pages, Forms & Smart Pop-ups',
        readTime: '9 min',
        summary: 'Structure every section of a landing page using AIDA, trim unnecessary form fields, and deploy polite, behavior-triggered pop-ups.',
        sections: [
          {
            heading: 'Anatomy of a High-Converting Landing Page',
            paragraphs: [
              'A landing page has ONE job and ZERO distracting navigation links. Follow this proven top-to-bottom sequence:',
            ],
            steps: [
              { title: '1. Clear Hero & Benefit Headline', detail: 'State the outcome clearly in under 10 words, plus a 1-sentence subheadline explaining who it is for.' },
              { title: '2. Tangible Offer Preview', detail: 'Show a mockup of the PDF, template, or product dashboard so value feels real.' },
              { title: '3. Frictionless Form & CTA Button', detail: 'Use action-oriented copy (“Get My Free Checklist”) instead of generic “Submit.” Add a privacy line underneath.' },
              { title: '4. Bullet Benefits & Social Proof', detail: 'Highlight 3–5 concrete takeaways alongside testimonials, logos, or real outcome numbers.' },
              { title: '5. Thank-You Page Loop', detail: 'Deliver the asset instantly AND invite the next step (watch a 2-min demo, join WhatsApp, or book a call).' },
            ],
          },
          {
            heading: 'Pop-ups That Convert Without Annoying',
            paragraphs: [
              'Avoid instant arrival pop-ups that block mobile readers before they read a word. Use exit-intent pop-ups on desktop or scroll-triggered slide-ins after 50% page depth.',
            ],
          },
        ],
        keyTakeaways: [
          'Every extra required form field can reduce conversions by 10–15%—justify every field.',
          'Never leave your Thank-You page blank; use it as your second highest-intent real estate.',
        ],
        terms: [
          {
            term: 'CRO (Conversion Rate Optimization)',
            definition: 'The systematic process of testing headlines, layouts, offers, and forms to lift the percentage of visitors who convert.',
            example: 'Testing “Start Free Trial” vs. “Try It Free for 14 Days” via an A/B test.',
          },
          {
            term: 'A/B Test',
            definition: 'Splitting traffic between two versions of a page or ad with one single change to measure which performs better.',
            example: 'Version A (5 fields) converts at 11% vs. Version B (2 fields) at 22%.',
          },
        ],
        sideNotes: [
          {
            title: 'Mobile Check',
            body: 'Over 65% of social ad clicks land on phones. Keep headlines short, buttons thumb-sized (44px+), and forms above the fold on mobile.',
            kind: 'warning',
          },
        ],
      },
      {
        id: 'm4-l3',
        title: 'WhatsApp Button Capture & Conversion Ads',
        readTime: '8 min',
        summary: 'Capture high-intent mobile leads instantly via WhatsApp buttons and align paid conversion ad copy cleanly with landing pages.',
        sections: [
          {
            heading: 'Message Match + WhatsApp Capture',
            paragraphs: [
              'One of RD Station’s biggest differentiators is conversational capture: adding a clean WhatsApp button on high-intent pages (pricing, services, product comparisons) lets mobile visitors ask a quick question instead of abandoning your form.',
              'Always ensure strict Message Match between your ad headline and landing page headline—if the ad promises “Free Dental Checkup,” the landing page hero must say those exact words.',
            ],
          },
        ],
        keyTakeaways: [
          'Pre-fill WhatsApp button messages with context (e.g., “Hi! I saw the Pricing Page and have a quick question about Plan B”).',
          'Match ad copy, imagery, and offer verbatim to the destination landing page.',
        ],
        terms: [
          {
            term: 'Message Match',
            definition: 'Aligning the headline and promise of an ad seamlessly with the headline of the landing page it links to.',
            example: 'Ad: “Save 30% on Accounting Software” → Landing H1: “Save 30% on Accounting Software Today.”',
          },
        ],
        sideNotes: [
          {
            title: 'Conversion Hack',
            body: 'Track WhatsApp button clicks as conversion events inside GA4 and Meta Ads Manager using custom click triggers or UTM links.',
            kind: 'playbook',
          },
        ],
      },
    ],
    caseStudy: {
      id: 'dm-cs-4',
      company: 'Unbounce',
      roleTitle: 'Conversion Rate Optimizer',
      title: 'Rescuing a Paid Ad Landing Page Stuck at 2.1% Conversion',
      difficulty: 'Intermediate',
      businessModel: 'Landing Page & CRO Software Platform',
      scenario: [
        'Velox Accounting spends $4,000/month sending Google Ads traffic directly to its generic homepage featuring 8 navigation links and a 9-field contact form asking for fax number, street address, and annual revenue.',
        'Conversion rate is stuck at 2.1% ($476 per lead). You have 14 days to launch a focused landing page, WhatsApp capture option, and A/B test plan.',
      ],
      metrics: [
        { label: 'Monthly Ad Spend', value: '$4,000', note: 'Google Search Ads' },
        { label: 'Current CVR', value: '2.1%', note: 'Homepage destination' },
        { label: 'Form Fields', value: '9 required', note: 'Heavy mobile drop-off' },
        { label: 'Target CVR', value: '12%+', note: 'Focused LP goal' },
      ],
      stakeholders: [
        { name: 'Rachel Kim', role: 'Marketing Director', priority: 'Cut CPL below $60', sentiment: 'Open to overhaul' },
        { name: 'David Stone', role: 'Managing Partner', priority: 'Only wants serious B2B leads', sentiment: 'Worried fewer fields hurt quality' },
      ],
      jdSkillsTested: ['Landing Page Architecture', 'Form Optimization', 'WhatsApp Capture', 'A/B Testing'],
      questions: [
        'Rewrite the hero headline, subheadline, and CTA button copy for Velox’s dedicated landing page.',
        'Which form fields do you cut vs. keep—and how do you reassure David about lead quality?',
        'Design 2 A/B test hypotheses for Weeks 3–4 once initial traffic hits.',
      ],
      idealApproach: [
        'Remove all top navigation links and trim the form to Name, Work Email, Phone/WhatsApp, and Company Size (4 fields).',
        'Use Work Email validation and company-size dropdown to protect lead quality without killing mobile CVR.',
        'Add a floating WhatsApp click-to-chat button pre-filled with “Free 15-min tax review” for hesitant mobile prospects.',
      ],
    },
    rolePlay: {
      id: 'dm-rp-4',
      title: 'Defending Fewer Form Fields to a Skeptical Stakeholder',
      company: 'Unbounce',
      persona: 'David Stone, Managing Partner at Velox Accounting',
      objective: 'Win approval to test a 4-field landing page and WhatsApp button without sacrificing lead quality.',
      brief: 'David thinks removing fields from his 9-field form will flood the firm with unqualified inquiries. Guide him calmly using CRO logic and a controlled A/B test.',
      steps: [
        {
          id: 'dm-rp-4-s1',
          speaker: 'David Stone',
          role: 'Managing Partner',
          message: 'If we drop our revenue, address, and referral fields, we’re going to waste hours calling freelancers who can’t afford us. Why shouldn’t we keep all 9 fields?',
          contextHint: 'Acknowledge his concern for sales quality first, then propose a testable compromise.',
          choices: [
            {
              label: 'Propose a 50/50 A/B test using Work Email + Company Size',
              quality: 'strong',
              responsePreview: 'Totally fair concern—we never want unqualified calls. What if we run a 14-day 50/50 test: keep Work Email + Company Size to filter fit automatically, while cutting fax/address until the discovery call?',
              feedback: 'Strong! You aligned with his goal (qualified leads) while lowering friction with measurable proof.',
              customerReaction: 'A 50/50 test sounds smart. If lead quality holds up with fewer fields, I’m happy to switch.',
            },
            {
              label: 'Quote industry statistics strongly',
              quality: 'acceptable',
              responsePreview: 'Industry benchmarks say extra fields hurt conversion by 15% each. We really need to cut them.',
              feedback: 'Accurate data, though pairing it with a quality guardrail (like Work Email) builds far more trust.',
              customerReaction: 'I believe the math, but how do we stop junk leads from getting through?',
            },
            {
              label: 'Back down and keep all 9 fields',
              quality: 'weak',
              responsePreview: 'Okay, if you feel strongly we can just leave the 9-field form as it is.',
              feedback: 'Too passive—your job as a marketer is to protect both lead volume and lead quality through testing.',
              customerReaction: 'Fine, though our ad costs are still painfully high this month.',
            },
          ],
        },
        {
          id: 'dm-rp-4-s2',
          speaker: 'David Stone',
          role: 'Managing Partner',
          message: 'And what about that WhatsApp button? Doesn’t that feel too casual for an accounting firm?',
          contextHint: 'Reframe WhatsApp around responsiveness and mobile buyer expectations.',
          choices: [
            {
              label: 'Frame it as instant VIP concierge access with business hours',
              quality: 'strong',
              responsePreview: 'On mobile, busy founders prefer a 10-second question over filling out a long form. We can set automated business-hour greetings and route qualified chats straight to intake—zero informality.',
              feedback: 'Excellent positioning—professional, structured, and backed by mobile behavior.',
              customerReaction: 'With automated greetings and clear hours, I like that. Let’s launch it alongside the test.',
            },
            {
              label: 'Say everyone uses WhatsApp now',
              quality: 'acceptable',
              responsePreview: 'Almost every modern brand puts WhatsApp on their site these days.',
              feedback: 'True in many markets, but tying it to busy mobile founders and control rules persuades executives faster.',
              customerReaction: 'Maybe, as long as my team isn’t pinged at midnight.',
            },
            {
              label: 'Remove the WhatsApp button completely',
              quality: 'weak',
              responsePreview: 'Fair point, let’s skip WhatsApp and stick strictly to email.',
              feedback: 'Missed opportunity to capture high-intent mobile prospects who prefer instant chat.',
              customerReaction: 'Okay, let’s see what email alone gets us.',
            },
          ],
        },
      ],
      debriefPoints: [
        'Executives resist CRO changes when they fear quality loss—pair friction removal with smart qualification fields.',
        'Frame A/B tests as low-risk experiments, not permanent blind bets.',
      ],
    },
    assignment: {
      id: 'dm-as-4',
      title: 'High-Converting Landing Page Wireframe & Offer Spec',
      deliverableType: 'Landing Page Spec',
      estimatedTime: '45 min',
      brief: 'Write the complete copy, section wireframe, form fields, WhatsApp greeting, and Thank-You page upsell for one lead-generation landing page.',
      requirements: [
        'Hero headline, subheadline, visual description, and first-person CTA copy.',
        'Form design with ≤4 fields + justification + privacy micro-copy.',
        'Pre-filled WhatsApp button message and automated greeting.',
        'Thank-You page layout delivering the asset + 1 next-step CTA.',
        '1 concrete A/B test hypothesis.',
      ],
      rubric: [
        'Single focused goal with zero nav distractions.',
        'Benefit-led copy with proof elements.',
        'Thoughtful form balance between CVR and lead quality.',
      ],
      template: `# Landing Page Wireframe & Offer Spec\n\n## Offer & Message Match\n- Ad Headline:\n- Landing Page H1:\n- Subheadline:\n\n## Form & Button\n- Fields (max 4):\n- CTA Button Text:\n- Micro-copy:\n\n## Social Proof & Benefits\n- Benefit 1:\n- Benefit 2:\n- Benefit 3:\n- Proof Element:\n\n## WhatsApp Capture\n- Pre-filled User Message:\n- Auto-Reply Greeting:\n\n## Thank-You Page Next Step\n- Delivery:\n- Next CTA:\n\n## First A/B Test Hypothesis\n- Variable to test & expected lift:\n`,
      portfolioTip: 'Sketch or mock up this wireframe in Figma, Canva, or Notion and link it right next to your written spec.',
    },
  },
];
