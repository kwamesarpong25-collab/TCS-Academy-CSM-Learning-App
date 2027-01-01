import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Check,
  Copy,
  Link2,
  Sliders,
} from 'lucide-react';
import { LabId } from '../types/course';

/* -------------------- 1. Funnel & ROI Calculator -------------------- */
export function FunnelRoiLab() {
  const [spend, setSpend] = useState(5000);
  const [cpc, setCpc] = useState(2.0);
  const [lpCvr, setLpCvr] = useState(12);
  const [leadToCust, setLeadToCust] = useState(8);
  const [avgTicket, setAvgTicket] = useState(650);

  const clicks = cpc > 0 ? Math.round(spend / cpc) : 0;
  const leads = Math.round(clicks * (lpCvr / 100));
  const customers = Math.max(0, Math.round(leads * (leadToCust / 100)));
  const cpl = leads > 0 ? spend / leads : 0;
  const cac = customers > 0 ? spend / customers : 0;
  const revenue = customers * avgTicket;
  const roas = spend > 0 ? revenue / spend : 0;
  const roiPct = spend > 0 ? ((revenue - spend) / spend) * 100 : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Funnel &amp; ROI Simulator
          </h3>
          <p className="text-xs text-slate-500">
            Model how traffic cost, landing page CVR, and close rate compound into CAC, ROAS, and Net ROI.
          </p>
        </div>
        <span className="font-mono text-xs font-semibold tabular-nums text-emerald-700">
          Live calculation
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {[
            { label: 'Monthly Ad Spend ($)', value: spend, min: 500, max: 50000, step: 500, fmt: (v: number) => `$${v.toLocaleString()}`, set: setSpend },
            { label: 'Average CPC ($)', value: cpc, min: 0.25, max: 15, step: 0.25, fmt: (v: number) => `$${v.toFixed(2)}`, set: setCpc },
            { label: 'Landing Page CVR (%)', value: lpCvr, min: 1, max: 45, step: 1, fmt: (v: number) => `${v}%`, set: setLpCvr },
            { label: 'Lead → Customer Rate (%)', value: leadToCust, min: 1, max: 30, step: 1, fmt: (v: number) => `${v}%`, set: setLeadToCust },
            { label: 'Average Deal / Order ($)', value: avgTicket, min: 50, max: 5000, step: 50, fmt: (v: number) => `$${v.toLocaleString()}`, set: setAvgTicket },
          ].map((ctrl) => (
            <label key={ctrl.label} className="block">
              <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                <span>{ctrl.label}</span>
                <span className="font-mono font-semibold tabular-nums text-slate-900">{ctrl.fmt(ctrl.value)}</span>
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                step={ctrl.step}
                value={ctrl.value}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-emerald-600"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 content-start">
          {[
            { label: 'Clicks / Visits', value: clicks.toLocaleString(), tone: 'text-slate-900' },
            { label: 'Leads Generated', value: leads.toLocaleString(), tone: 'text-slate-900' },
            { label: 'Cost Per Lead (CPL)', value: leads > 0 ? `$${cpl.toFixed(2)}` : '—', tone: 'text-slate-900' },
            { label: 'New Customers', value: customers.toLocaleString(), tone: 'text-slate-900' },
            { label: 'CAC', value: customers > 0 ? `$${cac.toFixed(0)}` : '—', tone: 'text-slate-900' },
            { label: 'Gross Revenue', value: `$${revenue.toLocaleString()}`, tone: 'text-emerald-700' },
            { label: 'ROAS', value: `${roas.toFixed(2)}x`, tone: roas >= 3 ? 'text-emerald-700' : roas >= 1 ? 'text-amber-700' : 'text-rose-700' },
            { label: 'Net ROI', value: `${roiPct >= 0 ? '+' : ''}${roiPct.toFixed(0)}%`, tone: roiPct >= 100 ? 'text-emerald-700' : roiPct >= 0 ? 'text-amber-700' : 'text-rose-700' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className={`mt-1 font-mono text-xl font-bold tabular-nums ${stat.tone}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------- 2. Lead Scoring & MQL Builder -------------------- */
const SIGNALS = [
  { id: 'vp', label: 'Director / VP / Founder job title', kind: 'Fit', pts: 20 },
  { id: 'work-email', label: 'Uses corporate work email', kind: 'Fit', pts: 10 },
  { id: 'company-size', label: 'Company has 20+ employees', kind: 'Fit', pts: 15 },
  { id: 'demo', label: 'Requested live demo / trial', kind: 'Behavior', pts: 40 },
  { id: 'pricing', label: 'Visited Pricing page twice', kind: 'Behavior', pts: 20 },
  { id: 'case-study', label: 'Downloaded case study PDF', kind: 'Behavior', pts: 10 },
  { id: 'gmail', label: 'Personal @gmail / @yahoo email', kind: 'Penalty', pts: -10 },
  { id: 'unsub', label: 'Unsubscribed or marked spam', kind: 'Penalty', pts: -25 },
];

export function LeadScoringLab() {
  const [selected, setSelected] = useState<string[]>(['vp', 'work-email', 'pricing', 'case-study']);
  const [threshold, setThreshold] = useState(60);

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const score = useMemo(
    () => SIGNALS.filter((s) => selected.includes(s.id)).reduce((sum, s) => sum + s.pts, 0),
    [selected]
  );

  const isMql = score >= threshold;
  const routing =
    score >= threshold
      ? { label: 'MQL — Route to Sales (<2 hr SLA)', cls: 'border-emerald-200 bg-emerald-50 text-emerald-800' }
      : score >= 25
      ? { label: 'Nurture — Keep in Email + WhatsApp Drip', cls: 'border-amber-200 bg-amber-50 text-amber-800' }
      : { label: 'Low Fit / Cold — Exclude from SDR Queue', cls: 'border-slate-200 bg-slate-100 text-slate-700' };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Lead Scoring &amp; MQL Builder
          </h3>
          <p className="text-xs text-slate-500">
            Toggle Fit &amp; Behavior signals to see when a contact qualifies as an MQL for Sales handoff.
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-500">Lead Score</p>
          <p className={`font-mono text-2xl font-bold tabular-nums ${isMql ? 'text-emerald-700' : 'text-slate-900'}`}>
            {score} pts
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-5">
        <div className="space-y-2 lg:col-span-3">
          {SIGNALS.map((sig) => {
            const active = selected.includes(sig.id);
            return (
              <button
                key={sig.id}
                type="button"
                onClick={() => toggle(sig.id)}
                className={`flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                  active
                    ? 'border-emerald-500 bg-emerald-50/70 text-slate-900'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className={`inline-flex h-4 w-4 items-center justify-center rounded border ${active ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-slate-300'}`}>
                    {active && <Check className="h-3 w-3" />}
                  </span>
                  <span className="font-medium">{sig.label}</span>
                </span>
                <span className={`font-mono text-xs font-semibold tabular-nums ${sig.pts >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {sig.pts >= 0 ? `+${sig.pts}` : sig.pts}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-4 lg:col-span-2">
          <div className={`rounded-lg border p-4 ${routing.cls}`}>
            <p className="text-xs font-medium opacity-80">Automated Routing Decision</p>
            <p className="mt-1 text-sm font-bold">{routing.label}</p>
          </div>

          <label className="block rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700">
              <span>MQL Routing Threshold</span>
              <span className="font-mono font-bold tabular-nums text-slate-900">{threshold} pts</span>
            </div>
            <input
              type="range"
              min={30}
              max={95}
              step={5}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-emerald-600"
            />
          </label>
        </div>
      </div>
    </div>
  );
}

/* -------------------- 3. Channel Prioritizer (ICE Matrix) -------------------- */
const INIT_CHANNELS = [
  { name: 'SEO & Blog', impact: 9, confidence: 8, ease: 5 },
  { name: 'Instagram / TikTok', impact: 8, confidence: 7, ease: 7 },
  { name: 'Google Search Ads', impact: 9, confidence: 8, ease: 6 },
  { name: 'YouTube Tutorials', impact: 8, confidence: 7, ease: 5 },
  { name: 'LinkedIn Organic', impact: 7, confidence: 8, ease: 8 },
  { name: 'Podcast Sponsorships', impact: 5, confidence: 4, ease: 4 },
];

export function ChannelMatrixLab() {
  const [rows, setRows] = useState(INIT_CHANNELS);

  const update = (idx: number, field: 'impact' | 'confidence' | 'ease', val: number) => {
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: val } : r)));
  };

  const ranked = useMemo(
    () =>
      [...rows]
        .map((r) => ({ ...r, score: (r.impact + r.confidence + r.ease) / 3 }))
        .sort((a, b) => b.score - a.score),
    [rows]
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-display text-lg font-bold text-slate-900">
          Channel Prioritizer (ICE Matrix)
        </h3>
        <p className="text-xs text-slate-500">
          Rate each channel 1–10 on Impact, Confidence, and Ease. Launch your top 2 ranked channels first.
        </p>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="px-3 py-2.5">Channel</th>
              <th className="px-3 py-2.5 text-center">Impact (1–10)</th>
              <th className="px-3 py-2.5 text-center">Confidence (1–10)</th>
              <th className="px-3 py-2.5 text-center">Ease (1–10)</th>
              <th className="px-3 py-2.5 text-right">ICE Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {rows.map((r, i) => {
              const score = (r.impact + r.confidence + r.ease) / 3;
              const isTop2 = ranked.slice(0, 2).some((t) => t.name === r.name);
              return (
                <tr key={r.name} className={isTop2 ? 'bg-emerald-50/50' : ''}>
                  <td className="px-3 py-2.5 font-semibold text-slate-900 whitespace-nowrap">
                    {r.name}
                    {isTop2 && (
                      <span className="ml-2 text-xs font-medium text-emerald-700">· Priority</span>
                    )}
                  </td>
                  {(['impact', 'confidence', 'ease'] as const).map((field) => (
                    <td key={field} className="px-3 py-2.5 text-center">
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={r[field]}
                        onChange={(e) => update(i, field, Math.min(10, Math.max(1, Number(e.target.value) || 1)))}
                        className="w-16 rounded border border-slate-200 bg-white px-2 py-1 text-center font-mono text-xs tabular-nums focus:border-emerald-500 focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="px-3 py-2.5 text-right font-mono font-bold tabular-nums text-emerald-700">
                    {score.toFixed(1)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* -------------------- 4. UTM Campaign Link Builder -------------------- */
export function UtmBuilderLab() {
  const [baseUrl, setBaseUrl] = useState('https://yourbrand.com/free-checklist');
  const [source, setSource] = useState('linkedin');
  const [medium, setMedium] = useState('organic_social');
  const [campaign, setCampaign] = useState('q2_lead_magnet');
  const [content, setContent] = useState('video_hook_a');
  const [copied, setCopied] = useState(false);

  const clean = (v: string) => v.trim().toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_-]/g, '');

  const generated = useMemo(() => {
    const safeBase = baseUrl.trim() || 'https://yourbrand.com';
    const params = new URLSearchParams();
    if (clean(source)) params.set('utm_source', clean(source));
    if (clean(medium)) params.set('utm_medium', clean(medium));
    if (clean(campaign)) params.set('utm_campaign', clean(campaign));
    if (clean(content)) params.set('utm_content', clean(content));
    const sep = safeBase.includes('?') ? '&' : '?';
    return `${safeBase}${sep}${params.toString()}`;
  }, [baseUrl, source, medium, campaign, content]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generated);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <h3 className="font-display text-lg font-bold text-slate-900">
          UTM Campaign Link Builder
        </h3>
        <p className="text-xs text-slate-500">
          Automatically normalizes lowercase tags with underscores for spotless GA4 &amp; CRM attribution.
        </p>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-xs font-medium text-slate-700">Destination URL</span>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
          />
        </label>
        {[
          { label: 'utm_source (e.g. linkedin, google, whatsapp)', value: source, set: setSource },
          { label: 'utm_medium (e.g. cpc, email, organic_social)', value: medium, set: setMedium },
          { label: 'utm_campaign (e.g. spring_launch)', value: campaign, set: setCampaign },
          { label: 'utm_content (optional variant)', value: content, set: setContent },
        ].map((f) => (
          <label key={f.label} className="block">
            <span className="text-xs font-medium text-slate-700">{f.label}</span>
            <input
              type="text"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-xs focus:border-emerald-500 focus:outline-none"
            />
          </label>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-900 p-4 text-emerald-300">
        <code className="min-w-0 flex-1 break-all font-mono text-xs">{generated}</code>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-400 cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied' : 'Copy URL'}
        </button>
      </div>
    </div>
  );
}

/* -------------------- Embedded wrapper & Hub -------------------- */
export function EmbeddedLab({ labId }: { labId: LabId }) {
  switch (labId) {
    case 'funnel-roi':
      return <FunnelRoiLab />;
    case 'lead-scoring':
      return <LeadScoringLab />;
    case 'channel-matrix':
      return <ChannelMatrixLab />;
    case 'utm-builder':
      return <UtmBuilderLab />;
  }
}

export function LabsHub() {
  const [activeLab, setActiveLab] = useState<LabId>('funnel-roi');
  const tabs: { id: LabId; label: string; icon: typeof Activity }[] = [
    { id: 'funnel-roi', label: 'Funnel & ROI Simulator', icon: BarChart3 },
    { id: 'lead-scoring', label: 'Lead Scoring Builder', icon: Activity },
    { id: 'channel-matrix', label: 'Channel Prioritizer', icon: Sliders },
    { id: 'utm-builder', label: 'UTM Link Builder', icon: Link2 },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-8 lg:px-10">
      <div>
        <p className="text-xs font-semibold text-emerald-700">Hands-On Digital Marketing Sandbox</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
          Interactive Marketing Labs
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Test real growth frameworks interactively—model CAC, ROAS, and ROI, design MQL lead scoring rules, rank acquisition channels, and generate GA4-ready UTM tracking links.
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
