const priorities = [
  { account: "Operating Bank", entity: "1010 · US Operations", variance: "$24,180.00" },
  { account: "Cash Clearing", entity: "1095 · Corporate", variance: "$8,460.00" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f5fb] px-5 py-8 text-slate-950 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold tracking-tight">Close command center</h1>
          <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm">
            P12 FY26
          </span>
        </div>

        <section className="mt-6 rounded-2xl bg-gradient-to-r from-[#20163e] to-[#50329a] p-8 text-white">
          <p className="text-sm text-violet-200">Close briefing</p>
          <h2 className="mt-2 text-2xl font-semibold">
            {priorities.length} overdue reconciliations need review
          </h2>
          <a
            href="#priorities"
            className="mt-5 inline-block rounded-lg bg-white px-4 py-2 text-sm font-medium text-violet-900"
          >
            Review priorities
          </a>
        </section>

        <section id="priorities" className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
            <h2 className="font-semibold">Priority worklist</h2>
            <span className="text-sm text-slate-600">Sample data</span>
          </div>
          <ul className="divide-y divide-slate-100">
            {priorities.map((row) => (
              <li key={row.account} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-medium">{row.account}</p>
                  <p className="text-sm text-slate-600">{row.entity}</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="font-medium tabular-nums">{row.variance} variance</span>
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 text-rose-800">Overdue</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}