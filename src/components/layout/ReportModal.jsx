import Pill from '../ui/Pill';

export default function ReportModal({ open, onClose, topAd, worstAd, recommendation, formatINR }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Report summary"
      onClick={onClose}
    >
      <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-soft" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <Pill tone="blue">Generated Report</Pill>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Performance Snapshot</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-200"
          >
            Close
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-2xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
            <div className="text-sm font-semibold text-emerald-700">Top performing ad</div>
            <div className="mt-1 font-medium text-slate-900">{topAd.ad_name}</div>
            <div className="mt-2 text-sm text-slate-600">
              ROAS {topAd.roas.toFixed(1)} | {formatINR(topAd.revenue)} revenue
            </div>
          </div>
          <div className="rounded-2xl bg-rose-50 p-5 ring-1 ring-rose-100">
            <div className="text-sm font-semibold text-rose-700">Worst performing ad</div>
            <div className="mt-1 font-medium text-slate-900">{worstAd.ad_name}</div>
            <div className="mt-2 text-sm text-slate-600">
              ROAS {worstAd.roas.toFixed(1)} | {formatINR(worstAd.spend)} spend
            </div>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <div className="text-sm font-semibold text-slate-700">Recommendation</div>
            <p className="mt-2 text-sm leading-6 text-slate-600">{recommendation}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
