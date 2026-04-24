import Pill from '../ui/Pill';
import RoadmapCard from '../cards/RoadmapCard';

export default function RoadmapSection({ roadmap }) {
  return (
    <section id="roadmap" className="scroll-mt-24 rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-slate-200">
      <div>
        <Pill tone="amber">Coming Soon</Pill>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">Built based on real user feedback</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          A focused roadmap for agencies that need better reporting, faster optimizations, and more context across
          clients and channels.
        </p>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roadmap.map((item) => (
          <RoadmapCard key={item} title={item} />
        ))}
      </div>
    </section>
  );
}
