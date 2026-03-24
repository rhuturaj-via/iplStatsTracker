import { motion } from 'framer-motion';
import clsx from 'clsx';

export default function StatCard({ title, value, subtitle, icon: Icon, tone = 'brand' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={clsx(
        'rounded-3xl p-5 shadow-lg shadow-brand-900/5',
        tone === 'brand' && 'bg-white',
        tone === 'accent' && 'bg-accent-500 text-white',
        tone === 'night' && 'bg-ink-900 text-white'
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={clsx('text-sm font-medium', tone === 'brand' ? 'text-ink-500' : 'text-white/75')}>{title}</p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight">{value}</p>
          <p className={clsx('mt-2 text-sm', tone === 'brand' ? 'text-ink-400' : 'text-white/80')}>{subtitle}</p>
        </div>
        <div className={clsx('rounded-2xl p-3', tone === 'brand' ? 'bg-brand-100 text-brand-700' : 'bg-white/15 text-white')}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </motion.div>
  );
}
