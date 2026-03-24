import { Search, Trophy, BarChart3 } from 'lucide-react';

const steps = [
  { icon: Search, title: 'Track teams fast', text: 'Jump between franchises, compare form, and scan the latest standings in one place.' },
  { icon: Trophy, title: 'Follow cap races', text: 'Orange Cap and Purple Cap boards stay front and center so you never miss a leaderboard swing.' },
  { icon: BarChart3, title: 'Read match momentum', text: 'Quick stat summaries highlight wins, net run rate, and standout performers for the season.' },
];

export default function TeamFormGuide() {
  return (
    <section className="rounded-[2rem] bg-ink-900 p-6 text-white shadow-xl shadow-ink-900/20">
      <div className="max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-300">Why fans use it</p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Built for quick IPL stat checks on mobile.</h2>
      </div>
      <div className="mt-6 grid gap-4">
        {steps.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-3xl bg-white/8 p-4 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl bg-accent-500/20 p-3 text-accent-300">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
