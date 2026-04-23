import Pill from '../ui/Pill';

export default function ReportSection({ reportOpen, onOpenReport, topAd, worstAd, recommendation, formatINR }) {
  return (
    <section className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <Pill tone="emerald">Report</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Fast summary for client calls</h2>
        </div>
        <div className="text-sm text-slate-500">Click the button above to surface the report summary</div>
      </div>

      {reportOpen ? (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
            <div className="text-sm font-semibold text-emerald-700">Top performing ad</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">{topAd.ad_name}</div>
            <div className="mt-2 text-sm text-slate-600">ROAS {topAd.roas.toFixed(1)} with strong CTR.</div>
          </div>
          <div className="rounded-2xl bg-rose-50 p-5 ring-1 ring-rose-100">
            <div className="text-sm font-semibold text-rose-700">Worst performing ad</div>
            <div className="mt-2 text-lg font-semibold text-slate-900">{worstAd.ad_name}</div>
            <div className="mt-2 text-sm text-slate-600">ROAS {worstAd.roas.toFixed(1)} and low efficiency.</div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <div className="text-sm font-semibold text-slate-700">Recommendation</div>
            <div className="mt-2 text-sm leading-6 text-slate-600">{recommendation}</div>
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
          The report section will appear here after you click <span className="font-semibold text-slate-700">Generate Report</span>.
        </div>
      )}
      <button
        type="button"
        onClick={onOpenReport}
        className="mt-5 inline-flex items-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
      >
        Generate Report
      </button>
      <div className="mt-3 text-xs text-slate-400">
        Top ad: {topAd.ad_name} | Worst ad: {worstAd.ad_name} | Summary: {recommendation}
      </div>
      <div className="mt-2 text-xs text-slate-400">Example revenue: {formatINR(topAd.revenue)}</div>
    </section>
  );
}
