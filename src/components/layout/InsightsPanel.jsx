import Pill from '../ui/Pill';
import InsightCard from '../cards/InsightCard';

export default function InsightsPanel({ insights }) {
  return (
    <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200">
      <div className="flex items-center justify-between">
        <div>
          <Pill tone="blue">AI Insights</Pill>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">What the data is saying</h2>
        </div>
      </div>
      <div className="mt-5 grid gap-4">
        {insights.map((item) => (
          <InsightCard key={item.title} {...item} />
        ))}
      </div>
    </div>
  );
}
