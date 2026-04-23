import Pill from '../ui/Pill';

export default function HeroActionCard({ title, value, tone, note }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-slate-500">{note}</div>
          <div className="mt-1 text-lg font-semibold text-slate-900">{title}</div>
        </div>
        <Pill tone={tone}>{value}</Pill>
      </div>
    </div>
  );
}
