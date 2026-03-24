import { motion } from 'framer-motion';

export default function LeaderboardTable({ title, columns, rows, accent }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl bg-white p-5 shadow-lg shadow-brand-900/5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold tracking-tight text-ink-900">{title}</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${accent}`}>Live snapshot</span>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="text-sm text-ink-400">
              {columns.map((column) => (
                <th key={column.key} className="pb-3 pr-4 font-semibold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.name} className="border-t border-brand-100 text-base text-ink-700">
                {columns.map((column) => (
                  <td key={column.key} className="py-3 pr-4 align-middle">
                    {column.key === 'rank' ? (
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700">
                        {index + 1}
                      </span>
                    ) : (
                      row[column.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
