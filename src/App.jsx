import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Activity, Flame, Shield, Trophy, RefreshCw, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import StatCard from './components/StatCard';
import LeaderboardTable from './components/LeaderboardTable';
import TeamFormGuide from './components/TeamFormGuide';

const pointsColumns = [
  { key: 'rank', label: '#' },
  { key: 'name', label: 'Team' },
  { key: 'played', label: 'P' },
  { key: 'won', label: 'W' },
  { key: 'lost', label: 'L' },
  { key: 'points', label: 'Pts' },
  { key: 'nrr', label: 'NRR' },
];

const playerColumns = [
  { key: 'rank', label: '#' },
  { key: 'name', label: 'Player' },
  { key: 'team', label: 'Team' },
  { key: 'value', label: 'Stat' },
];

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/ipl/summary');
      setData(response.data);
    } catch (err) {
      setError('Unable to load IPL stats right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const topSummary = useMemo(() => {
    if (!data) return [];
    return [
      {
        title: 'Matches tracked',
        value: data.overview.matchesTracked,
        subtitle: `${data.overview.teams} teams in the title race`,
        icon: Activity,
        tone: 'brand',
      },
      {
        title: 'Orange Cap leader',
        value: data.orangeCap[0]?.value ?? '-',
        subtitle: data.orangeCap[0] ? `${data.orangeCap[0].name} · ${data.orangeCap[0].team}` : 'Awaiting update',
        icon: Flame,
        tone: 'accent',
      },
      {
        title: 'Purple Cap leader',
        value: data.purpleCap[0]?.value ?? '-',
        subtitle: data.purpleCap[0] ? `${data.purpleCap[0].name} · ${data.purpleCap[0].team}` : 'Awaiting update',
        icon: Shield,
        tone: 'night',
      },
    ];
  }, [data]);

  return (
    <main className="min-h-screen pb-10 text-ink-900">
      <section className="px-4 pt-4 sm:px-5">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-brand-500 to-accent-500 px-5 py-8 text-white shadow-2xl shadow-brand-700/20 sm:px-8 sm:py-10"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/75">IPL Stats Tracker</p>
                <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Everything fans need to follow the IPL table, top scorers, and wicket leaders.</h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  A fast mobile-first dashboard for standings, Orange Cap, Purple Cap, and team momentum.
                </p>
              </div>
              <button
                onClick={loadData}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-brand-700 transition hover:brightness-105 active:scale-[0.98]"
              >
                <RefreshCw className="h-5 w-5" />
                Refresh stats
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-6 sm:px-5">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="h-36 animate-pulse rounded-3xl bg-white shadow-lg shadow-brand-900/5" />
              ))
            : topSummary.map((item) => <StatCard key={item.title} {...item} />)}
        </div>
      </section>

      <section className="px-4 py-2 sm:px-5">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-6">
            {error ? (
              <div className="rounded-3xl bg-white p-6 shadow-lg shadow-brand-900/5">
                <div className="flex items-start gap-3 text-rose-600">
                  <AlertCircle className="mt-0.5 h-5 w-5" />
                  <div>
                    <p className="text-lg font-semibold">Stats unavailable</p>
                    <p className="mt-1 text-sm text-ink-500">{error}</p>
                    <button
                      onClick={loadData}
                      className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-brand-600 px-5 py-3 font-semibold text-white"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {!loading && data ? (
              <LeaderboardTable
                title="Points table"
                columns={pointsColumns}
                rows={data.pointsTable}
                accent="bg-brand-100 text-brand-700"
              />
            ) : null}

            <div className="grid gap-6 xl:grid-cols-2">
              {!loading && data ? (
                <LeaderboardTable
                  title="Orange Cap"
                  columns={playerColumns}
                  rows={data.orangeCap}
                  accent="bg-orange-100 text-orange-700"
                />
              ) : null}
              {!loading && data ? (
                <LeaderboardTable
                  title="Purple Cap"
                  columns={playerColumns}
                  rows={data.purpleCap}
                  accent="bg-violet-100 text-violet-700"
                />
              ) : null}
            </div>
          </div>

          <div className="space-y-6">
            <TeamFormGuide />
            {!loading && data ? (
              <section className="rounded-[2rem] bg-white p-6 shadow-lg shadow-brand-900/5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-400">Current front-runner</p>
                    <h2 className="text-2xl font-bold tracking-tight">{data.pointsTable[0]?.name}</h2>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-3xl bg-brand-50 p-4">
                    <p className="text-sm text-ink-400">Points</p>
                    <p className="mt-1 text-2xl font-bold text-brand-700">{data.pointsTable[0]?.points}</p>
                  </div>
                  <div className="rounded-3xl bg-accent-50 p-4">
                    <p className="text-sm text-ink-400">Net run rate</p>
                    <p className="mt-1 text-2xl font-bold text-accent-700">{data.pointsTable[0]?.nrr}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink-500">
                  Snapshot updates from the local tracker API so you can monitor the title race without digging through multiple pages.
                </p>
              </section>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
