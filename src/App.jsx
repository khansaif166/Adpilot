import React, { useMemo, useState } from 'react';

import { ads, insights, roadmap } from './data/ads';
import { statusMeta } from './constants/dashboard';
import { formatINR, getStatus } from './utils/format';
import Navbar from './components/layout/Navbar';
import Header from './components/layout/Header';
import PerformanceTable from './components/layout/PerformanceTable';
import InsightsPanel from './components/layout/InsightsPanel';
import ReportSection from './components/layout/ReportSection';
import RoadmapSection from './components/layout/RoadmapSection';
import ReportModal from './components/layout/ReportModal';

function App() {
  const [reportOpen, setReportOpen] = useState(false);

  const rows = useMemo(
    () =>
      ads.map((ad) => {
        const status = getStatus(ad.roas);
        return { ...ad, status, meta: statusMeta[status] };
      }),
    [],
  );

  const scaleAds = rows.filter((ad) => ad.status === 'SCALE');
  const pauseAds = rows.filter((ad) => ad.status === 'PAUSE');
  const improveAds = rows.filter((ad) => ad.status === 'IMPROVE');

  const topAd = [...rows].sort((a, b) => b.roas - a.roas)[0];
  const worstAd = [...rows].sort((a, b) => a.roas - b.roas)[0];
  const recommendation = `Shift more budget into ${topAd.ad_name} and pause ${worstAd.ad_name} until the creative and offer are rebuilt.`;

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <Header scaleAd={scaleAds[0]} pauseAd={pauseAds[0]} improveAd={improveAds[0]} />

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <PerformanceTable rows={rows} />
          <InsightsPanel insights={insights} />
        </section>

        <section className="mt-8">
          <ReportSection
            reportOpen={reportOpen}
            onOpenReport={() => setReportOpen(true)}
            topAd={topAd}
            worstAd={worstAd}
            recommendation={recommendation}
            formatINR={formatINR}
          />
        </section>

        <section className="mt-8">
          <RoadmapSection roadmap={roadmap} />
        </section>
      </div>

      <ReportModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        topAd={topAd}
        worstAd={worstAd}
        recommendation={recommendation}
        formatINR={formatINR}
      />
    </main>
  );
}

export default App;
