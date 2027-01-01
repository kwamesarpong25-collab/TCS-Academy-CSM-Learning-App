import { useState } from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Code2,
  AlertTriangle,
  XCircle,
  TrendingUp,
  RotateCcw,
} from 'lucide-react';
import { LabId } from '../types/course';

export function HealthScoreLab() {
  const [usage, setUsage] = useState(76);
  const [support, setSupport] = useState(84);
  const [relationship, setRelationship] = useState(65);
  const [commercial, setCommercial] = useState(80);
  const [overrideChampionLeft, setOverrideChampionLeft] = useState(false);
  const [overrideP1Outage, setOverrideP1Outage] = useState(false);

  const [wUsage, setWUsage] = useState(35);
  const [wSupport, setWSupport] = useState(20);
  const [wRelationship, setWRelationship] = useState(20);
  const [wCommercial, setWCommercial] = useState(25);

  const totalWeight = wUsage + wSupport + wRelationship + wCommercial || 1;
  const rawScore = Math.round(
    (usage * wUsage + support * wSupport + relationship * wRelationship + commercial * wCommercial) /
      totalWeight
  );

  const hasOverride = overrideChampionLeft || overrideP1Outage;
  const effectiveScore = hasOverride ? Math.min(rawScore, 48) : rawScore;

  const band =
    effectiveScore >= 80
      ? {
          label: 'Green · Healthy',
          color: 'text-emerald-700',
          bg: 'bg-emerald-50 border-emerald-200',
          bar: 'bg-emerald-500',
          icon: CheckCircle2,
          action: 'Shift focus to multi-threading, peer benchmarks, and expansion discovery (EQLs).',
        }
      : effectiveScore >= 55
      ? {
          label: 'Amber · Needs Attention',
          color: 'text-amber-700',
          bg: 'bg-amber-50 border-amber-200',
          bar: 'bg-amber-500',
          icon: AlertTriangle,
          action: 'Send signal-backed outreach with concrete value insight; schedule sponsor alignment call inside 10 days.',
        }
      : {
          label: 'Red · At Risk',
          color: 'text-rose-700',
          bg: 'bg-rose-50 border-rose-200',
          bar: 'bg-rose-500',
          icon: XCircle,
          action: 'Trigger formal 30-day Get-Well Plan, assign executive sponsor, and run internal War Room today.',
        };

  const BandIcon = band.icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-medium text-indigo-600">Interactive Lab · Weighted Telemetry</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            Customer Health Score Modeler
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Tune dimension scores, weights, and hard Red Overrides to spot watermelon accounts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setUsage(76);
            setSupport(84);
            setRelationship(65);
            setCommercial(80);
            setWUsage(35);
            setWSupport(20);
            setWRelationship(20);
            setWCommercial(25);
            setOverrideChampionLeft(false);
            setOverrideP1Outage(false);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          {[
            { label: 'Product Adoption & Telemetry', val: usage, setVal: setUsage, weight: wUsage, setW: setWUsage },
            { label: 'Technical & Support Health', val: support, setVal: setSupport, weight: wSupport, setW: setWSupport },
            { label: 'Relationship & Exec Sentiment', val: relationship, setVal: setRelationship, weight: wRelationship, setW: setWRelationship },
            { label: 'Commercial & Value Realization', val: commercial, setVal: setCommercial, weight: wCommercial, setW: setWCommercial },
          ].map((row) => (
            <div key={row.label} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-medium text-slate-800">{row.label}</span>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="text-xs text-slate-500">
                    Weight:{' '}
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={row.weight}
                      onChange={(e) => row.setW(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                      className="w-14 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-right text-xs font-medium text-slate-700"
                    />
                    %
                  </span>
                  <span className="font-mono text-sm font-semibold text-indigo-700">{row.val}/100</span>
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={row.val}
                onChange={(e) => row.setVal(Number(e.target.value))}
                className="mt-2.5 h-2 w-full cursor-pointer accent-indigo-600"
              />
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={overrideChampionLeft}
                onChange={(e) => setOverrideChampionLeft(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-rose-600"
              />
              Red Override: Champion departed
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={overrideP1Outage}
                onChange={(e) => setOverrideP1Outage(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-rose-600"
              />
              Red Override: Active P1 outage
            </label>
          </div>
          {totalWeight !== 100 && (
            <p className="text-xs text-amber-700">
              Note: Weights currently sum to {totalWeight}% (automatically normalized in score).
            </p>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:col-span-2">
          <div className={`rounded-xl border p-5 ${band.bg}`}>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <BandIcon className={`h-4 w-4 ${band.color}`} />
              <span className={band.color}>{band.label}</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2 tabular-nums">
              <span className="font-display text-5xl font-bold tracking-tight text-slate-900">
                {effectiveScore}
              </span>
              <span className="text-sm font-medium text-slate-500">/ 100</span>
            </div>
            {hasOverride && (
              <p className="mt-2 text-xs font-medium text-rose-700">
                Raw telemetry score was {rawScore}, capped at 48 by active Red Override.
              </p>
            )}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/80">
              <div
                className={`h-full rounded-full transition-all duration-200 ${band.bar}`}
                style={{ width: `${effectiveScore}%` }}
              />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              <strong className="font-semibold text-slate-900">Recommended Playbook: </strong>
              {band.action}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-800">Test the Watermelon Scenario</p>
            <p className="mt-1">
              Slide Adoption to <strong>95</strong> and Commercial to <strong>90</strong>, then check{' '}
              <em>Champion departed</em>. Notice how a real Red Override prevents false confidence!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MetricsCalculatorLab() {
  const [startArr, setStartArr] = useState(2000000);
  const [churnArr, setChurnArr] = useState(220000);
  const [contractionArr, setContractionArr] = useState(80000);
  const [expansionArr, setExpansionArr] = useState(540000);
  const [newArr, setNewArr] = useState(400000);
  const [cac, setCac] = useState(28000);
  const [grossMarginPct, setGrossMarginPct] = useState(80);
  const [arpu, setArpu] = useState(32000);

  const safeStart = Math.max(1, startArr);
  const grr = ((startArr - churnArr - contractionArr) / safeStart) * 100;
  const nrr = ((startArr - churnArr - contractionArr + expansionArr) / safeStart) * 100;
  const lost = Math.max(1, churnArr + contractionArr);
  const quickRatio = (newArr + expansionArr) / lost;
  const churnRateDec = Math.max(0.01, (churnArr + contractionArr) / safeStart);
  const ltv = (arpu * (grossMarginPct / 100)) / churnRateDec;
  const ltvToCac = cac > 0 ? ltv / cac : 0;
  const paybackMonths = arpu > 0 && grossMarginPct > 0 ? cac / ((arpu * (grossMarginPct / 100)) / 12) : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-medium text-violet-600">Interactive Lab · Board & Interview Math</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            SaaS Retention & Unit Economics Calculator
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Pre-loaded with the Week 9 HubSpot cohort ($2.0M start). Edit any dollar figure to see live impact.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStartArr(2000000);
            setChurnArr(220000);
            setContractionArr(80000);
            setExpansionArr(540000);
            setNewArr(400000);
            setCac(28000);
            setGrossMarginPct(80);
            setArpu(32000);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Load Week 9 Case
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { label: 'Starting Cohort ARR ($)', val: startArr, set: setStartArr, step: 50000 },
            { label: 'Logo Churn ARR ($)', val: churnArr, set: setChurnArr, step: 10000 },
            { label: 'Contraction / Downsell ($)', val: contractionArr, set: setContractionArr, step: 10000 },
            { label: 'Expansion ARR Added ($)', val: expansionArr, set: setExpansionArr, step: 10000 },
            { label: 'Net New Logos ARR ($)', val: newArr, set: setNewArr, step: 25000 },
            { label: 'Avg Customer ARPU ($/yr)', val: arpu, set: setArpu, step: 2000 },
            { label: 'Customer CAC ($)', val: cac, set: setCac, step: 2000 },
            { label: 'Gross Margin (%)', val: grossMarginPct, set: setGrossMarginPct, step: 1 },
          ].map((f) => (
            <label key={f.label} className="block">
              <span className="text-xs font-medium text-slate-600">{f.label}</span>
              <input
                type="number"
                step={f.step}
                min={0}
                value={f.val}
                onChange={(e) => f.set(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
              />
            </label>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Gross Revenue Retention (GRR)</p>
            <p className={`mt-1 font-mono text-3xl font-bold tabular-nums ${grr >= 90 ? 'text-emerald-700' : grr >= 82 ? 'text-amber-700' : 'text-rose-700'}`}>
              {grr.toFixed(1)}%
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {grr >= 90 ? 'Top-tier enterprise durability' : 'Leaky bucket warning — target 90%+'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Net Revenue Retention (NRR)</p>
            <p className={`mt-1 font-mono text-3xl font-bold tabular-nums ${nrr >= 115 ? 'text-emerald-700' : nrr >= 100 ? 'text-indigo-700' : 'text-rose-700'}`}>
              {nrr.toFixed(1)}%
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {nrr >= 115 ? 'Compounding expansion engine' : nrr >= 100 ? 'Growing, room to expand' : 'Base shrinking YoY'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">SaaS Quick Ratio</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
              {quickRatio.toFixed(2)}×
            </p>
            <p className="mt-1 text-xs text-slate-600">
              {quickRatio >= 4 ? 'Healthy efficient growth (≥4×)' : 'Improve retention or expansion velocity'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">LTV:CAC / Payback</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
              {ltvToCac.toFixed(1)}:1
            </p>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              Payback ~{paybackMonths.toFixed(1)} mo (Est. LTV ${(ltv / 1000).toFixed(0)}k)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ApiScenario {
  id: string;
  label: string;
  company: string;
  method: string;
  endpoint: string;
  status: number;
  statusText: string;
  request: string;
  response: string;
  diagnosis: string;
}

const API_SCENARIOS: ApiScenario[] = [
  {
    id: 'ph-200',
    label: '200 OK · Event Capture',
    company: 'PostHog',
    method: 'POST',
    endpoint: 'https://us.i.posthog.com/capture/',
    status: 200,
    statusText: 'OK',
    request: `{\n  "api_key": "phc_demo_project_key",\n  "event": "workspace_upgraded",\n  "distinct_id": "usr_9912",\n  "properties": {\n    "plan": "enterprise",\n    "mrr_usd": 4500\n  }\n}`,
    response: `{\n  "status": 1\n}`,
    diagnosis:
      'Payload accepted cleanly. If events still appear missing in charts, check project environment filters (staging vs. prod) and verify distinct_id matches the frontend identify() UUID.',
  },
  {
    id: 'ph-429',
    label: '429 · Rate Limited',
    company: 'PostHog',
    method: 'POST',
    endpoint: 'https://us.i.posthog.com/capture/',
    status: 429,
    statusText: 'Too Many Requests',
    request: `// Burst: 4,000 backfilled profile calls in 2 seconds\n{\n  "api_key": "phc_demo_project_key",\n  "event": "$identify",\n  "distinct_id": "usr_4421"\n}`,
    response: `{\n  "type": "throttled_error",\n  "code": "throttled",\n  "detail": "Request was throttled. Expected available in 18 seconds.",\n  "retry_after": 18\n}`,
    diagnosis:
      'Client exceeded burst concurrency limits. Recommended fix: switch bulk historical jobs to the /batch/ endpoint, respect the Retry-After header, and implement exponential backoff.',
  },
  {
    id: 'hs-401',
    label: '401 · Expired Token',
    company: 'HubSpot',
    method: 'GET',
    endpoint: 'https://api.hubapi.com/crm/v3/objects/contacts',
    status: 401,
    statusText: 'Unauthorized',
    request: `Authorization: Bearer pat-na1-expired-token-9f2a\nAccept: application/json`,
    response: `{\n  "status": "error",\n  "message": "Authentication credentials not found. This API supports OAuth 2.0 authentication.",\n  "correlationId": "c81a4e21-8f0b-44de-9a11"\n}`,
    diagnosis:
      'Invalid or rotated Private App / OAuth access token. Check token rotation history in HubSpot Connected Apps and refresh the secret stored in the customer’s CI/middleware.',
  },
  {
    id: 'tg-hook',
    label: 'Webhook · Candidate Done',
    company: 'TestGorilla',
    method: 'POST',
    endpoint: 'https://ats.brightcart.example/webhooks/testgorilla',
    status: 403,
    statusText: 'Forbidden (Bad HMAC)',
    request: `X-TG-Signature: sha256=9ac1f72...\n{\n  "event": "assessment.completed",\n  "candidate_id": "cand_7821",\n  "average_score": 88,\n  "role": "Senior Backend Engineer"\n}`,
    response: `{\n  "error": "invalid_hmac_signature",\n  "hint": "Signing secret mismatch between TestGorilla and Greenhouse listener"\n}`,
    diagnosis:
      'TestGorilla delivered the event, but the customer ATS rejected the signature header. Verify the HMAC webhook signing secret matches exactly on both sides with zero trailing whitespace.',
  },
];

export function ApiExplorerLab() {
  const [selectedId, setSelectedId] = useState(API_SCENARIOS[0].id);
  const scenario = API_SCENARIOS.find((s) => s.id === selectedId) ?? API_SCENARIOS[0];
  const isOk = scenario.status >= 200 && scenario.status < 300;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <p className="text-xs font-medium text-cyan-700">Interactive Lab · Simulated REST & Webhooks</p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          API & Webhook Response Inspector
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Switch scenarios to inspect real-world payloads, HTTP status codes, and TCS debugging moves.
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {API_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedId(s.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedId === s.id
                ? 'border-cyan-600 bg-cyan-50 text-cyan-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {s.company} · {s.label}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-lg border border-slate-200 bg-slate-950 p-4 text-xs text-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 font-mono">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="rounded bg-indigo-500/20 px-2 py-0.5 font-semibold text-indigo-300">
              {scenario.method}
            </span>
            <span className="truncate text-slate-300">{scenario.endpoint}</span>
          </div>
          <span
            className={`font-semibold whitespace-nowrap ${
              isOk ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            HTTP {scenario.status} {scenario.statusText}
          </span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-1.5 text-[11px] font-medium text-slate-400">Request / Outbound Payload</p>
            <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-sky-200">
              {scenario.request}
            </pre>
          </div>
          <div>
            <p className="mb-1.5 text-[11px] font-medium text-slate-400">Response Body</p>
            <pre
              className={`overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-[11px] leading-relaxed ${
                isOk ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {scenario.response}
            </pre>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-cyan-200 bg-cyan-50/60 p-4">
        <p className="text-xs font-semibold text-cyan-900">TCS Diagnostic Takeaway</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{scenario.diagnosis}</p>
      </div>
    </div>
  );
}

export function EquityCalculatorLab() {
  const [options, setOptions] = useState(20000);
  const [totalSharesM, setTotalSharesM] = useState(40);
  const [strikePrice, setStrikePrice] = useState(1.5);
  const [exitValuationM, setExitValuationM] = useState(400);
  const [dilutionPct, setDilutionPct] = useState(30);
  const [baseSalary, setBaseSalary] = useState(108000);

  const rawOwnershipPct = (options / (Math.max(1, totalSharesM) * 1_000_000)) * 100;
  const dilutedOwnershipPct = rawOwnershipPct * (1 - dilutionPct / 100);
  const grossExitValue = (dilutedOwnershipPct / 100) * (exitValuationM * 1_000_000);
  const exerciseCost = options * strikePrice;
  const netPreTax = grossExitValue - exerciseCost;
  const annualizedUpside = netPreTax / 4;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <p className="text-xs font-medium text-rose-600">Interactive Lab · Startup Offer Due Diligence</p>
        <h3 className="mt-1 text-lg font-semibold text-slate-900">
          Stock Options & Equity Dilution Modeler
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Pre-loaded with Week 12 Offer B (20,000 ISOs @ $1.50 strike / 40M shares). Stress-test realistic exits.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-3.5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-medium text-slate-600">Option Grant (# shares)</span>
              <input
                type="number"
                value={options}
                step={1000}
                min={0}
                onChange={(e) => setOptions(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-600">Fully Diluted Shares (M)</span>
              <input
                type="number"
                value={totalSharesM}
                step={1}
                min={1}
                onChange={(e) => setTotalSharesM(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-600">409A Strike Price ($)</span>
              <input
                type="number"
                value={strikePrice}
                step={0.1}
                min={0}
                onChange={(e) => setStrikePrice(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums text-slate-900"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-slate-600">Base Salary ($/yr)</span>
              <input
                type="number"
                value={baseSalary}
                step={2000}
                min={0}
                onChange={(e) => setBaseSalary(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm tabular-nums text-slate-900"
              />
            </label>
          </div>

          <label className="block rounded-lg border border-slate-100 bg-slate-50 p-3">
            <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
              <span>Hypothetical Exit Valuation</span>
              <span className="font-mono font-semibold text-indigo-700">${exitValuationM}M</span>
            </div>
            <input
              type="range"
              min={50}
              max={2000}
              step={25}
              value={exitValuationM}
              onChange={(e) => setExitValuationM(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-indigo-600"
            />
          </label>

          <label className="block rounded-lg border border-slate-100 bg-slate-50 p-3">
            <div className="flex justify-between text-xs font-medium text-slate-700 tabular-nums">
              <span>Expected Future Dilution</span>
              <span className="font-mono font-semibold text-rose-700">{dilutionPct}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={5}
              value={dilutionPct}
              onChange={(e) => setDilutionPct(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-rose-600"
            />
          </label>
        </div>

        <div className="flex flex-col justify-between gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Diluted Ownership %</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900">
                {dilutedOwnershipPct.toFixed(4)}%
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                Pre-dilution: {rawOwnershipPct.toFixed(4)}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Cash Needed to Exercise</p>
              <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-rose-700">
                ${exerciseCost.toLocaleString()}
              </p>
              <p className="mt-1 text-xs text-slate-500">Due within 90 days if leaving</p>
            </div>
          </div>

          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-5">
            <p className="text-xs font-semibold text-indigo-700">
              Net Pre-Tax Equity Value @ ${exitValuationM}M Exit
            </p>
            <p className={`mt-1 font-display text-4xl font-bold tabular-nums ${netPreTax >= 0 ? 'text-slate-900' : 'text-rose-700'}`}>
              {netPreTax >= 0 ? `$${Math.round(netPreTax).toLocaleString()}` : `-$${Math.round(Math.abs(netPreTax)).toLocaleString()}`}
            </p>
            <p className="mt-2 text-xs text-slate-700 tabular-nums">
              Annualized over 4-year vest:{' '}
              <strong>${Math.round(annualizedUpside).toLocaleString()}/yr</strong> (Gross value: $
              {Math.round(grossExitValue).toLocaleString()}) · Blended w/ base:{' '}
              <strong>${Math.round(baseSalary + Math.max(0, annualizedUpside)).toLocaleString()}/yr</strong>
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Illustrative pre-tax estimate only — excludes liquidation preferences, AMT, and capital gains tax.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EmbeddedLab({ labId }: { labId: LabId }) {
  switch (labId) {
    case 'health-score':
      return <HealthScoreLab />;
    case 'metrics':
      return <MetricsCalculatorLab />;
    case 'api-explorer':
      return <ApiExplorerLab />;
    case 'equity':
      return <EquityCalculatorLab />;
  }
}

export function LabsHub() {
  const [activeLab, setActiveLab] = useState<LabId>('health-score');
  const tabs: { id: LabId; label: string; icon: typeof Activity }[] = [
    { id: 'health-score', label: 'Health Score Modeler', icon: Activity },
    { id: 'metrics', label: 'GRR / NRR Calculator', icon: BarChart3 },
    { id: 'api-explorer', label: 'API & Webhook Inspector', icon: Code2 },
    { id: 'equity', label: 'Stock Options & Equity', icon: TrendingUp },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8 lg:px-10">
      <div>
        <p className="text-xs font-semibold text-indigo-600">Hands-On Practice Sandbox</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          Interactive TCS Labs
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Test real Technical Customer Success models interactively — build weighted health scores, stress-test SaaS retention math, debug HTTP payloads, and evaluate startup equity offers.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeLab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveLab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <EmbeddedLab labId={activeLab} />
    </div>
  );
}
