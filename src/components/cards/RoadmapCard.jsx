export default function RoadmapCard({ title }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-soft ring-1 ring-slate-200">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-sm font-semibold text-slate-700">
          •
        </div>
        <div className="text-sm font-medium text-slate-800">{title}</div>
      </div>
    </div>
  );
}
