import Pill from '../ui/Pill';
import HeroActionCard from '../cards/HeroActionCard';

export default function Header({ scaleAd, pauseAd, improveAd }) {
  return (
    <header
      id="dashboard"
      className="rounded-[2rem] border border-slate-200 bg-white px-6 py-6 shadow-soft ring-1 ring-white/60"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <Pill tone="blue">Adpilot</Pill>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Know Exactly What To Do With Your Ads
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Instantly see which ads to scale, pause, or improve. Built for performance marketing teams that need a
            fast, decision-first view.
          </p>
        </div>
        <div className="grid gap-3 md:w-[340px]">
          <HeroActionCard
            note="Do This Now"
            title={`Scale ${scaleAd?.ad_name ?? 'Ad X'}`}
            value={`ROAS ${scaleAd?.roas ?? 3.2}`}
            tone="emerald"
          />
          <HeroActionCard
            note="Protect Budget"
            title={`Pause ${pauseAd?.ad_name ?? 'Ad Y'}`}
            value={`ROAS ${pauseAd?.roas ?? 0.6}`}
            tone="rose"
          />
          <HeroActionCard
            note="Needs Fixing"
            title={`Improve ${improveAd?.ad_name ?? 'Ad Z'}`}
            value="Low conversion"
            tone="amber"
          />
        </div>
      </div>
    </header>
  );
}
