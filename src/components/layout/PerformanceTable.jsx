import Pill from '../ui/Pill';
import { formatINR } from '../../utils/format';

export default function PerformanceTable({ rows }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200">
      <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <Pill tone="slate">Performance Table</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Ads Performance Overview</h2>
        </div>
        <div className="text-sm text-slate-500">Decision logic is automatic from ROAS</div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {['Ad Name', 'Spend', 'CTR', 'ROAS', 'Status'].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((ad) => (
              <tr key={ad.ad_name} className="transition-colors hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div className="font-medium text-slate-900">{ad.ad_name}</div>
                  <div className="mt-1 max-w-md text-sm text-slate-500">{ad.ad_copy}</div>
                </td>
                <td className="px-5 py-4 text-sm text-slate-700">{formatINR(ad.spend)}</td>
                <td className="px-5 py-4 text-sm text-slate-700">{ad.ctr.toFixed(1)}%</td>
                <td className="px-5 py-4 text-sm font-semibold text-slate-900">{ad.roas.toFixed(1)}</td>
                <td className="px-5 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${ad.meta.badge}`}>
                    {ad.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
