"use client";

import Link from "next/link";
import { useState } from "react";

const sections = [
  {
    name: "Close workspace",
    items: [
      { name: "Close command center", detail: "Period priorities and exceptions", href: "/" },
      { name: "Reconciliation Compliance", detail: "Worklists, balances, explanations, and approvals" },
      { name: "Transaction Matching", detail: "Match rules, source transactions, and exceptions" },
      { name: "Alerts", detail: "Assignments, due dates, and close issues" },
    ],
  },
  {
    name: "Data Integration",
    items: [
      { name: "Connections", detail: "ERP, bank, processor, and file sources" },
      { name: "Mappings", detail: "Source fields, account mappings, and group rules" },
      { name: "Data loads", detail: "Balance and transaction imports, run history, and rejected rows" },
      { name: "Schedules", detail: "Recurring loads and job monitoring" },
    ],
  },
  {
    name: "Administration",
    items: [
      { name: "Profiles", detail: "Reusable account reconciliation definitions", href: "/profiles" },
      { name: "Periods and formats", detail: "Fiscal calendars, close controls, and reconciliation formats" },
      { name: "Users and teams", detail: "Assignments, access, and reviewer roles" },
      { name: "Reporting and audit", detail: "Close progress, drill-through, exports, and change history" },
    ],
  },
];

export default function DestinationsPage() {
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const results = sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        `${section.name} ${item.name} ${item.detail}`.toLowerCase().includes(search),
      ),
    }))
    .filter((section) => section.items.length > 0);

  return (
    <main className="min-h-[calc(100vh-57px)] bg-[#f5f5fb] px-5 py-8 text-slate-950 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          All destinations
        </h1>
        <label className="mt-6 block max-w-xl text-sm font-medium">
          Search destinations
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for balance loads, match rules, or reports"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
          />
        </label>

        <div className="mt-6 grid items-start gap-4 xl:grid-cols-3">
          {results.map((section) => (
            <section key={section.name} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
              <h2 className="border-b border-slate-200 px-5 py-4 font-semibold">
                {section.name}
              </h2>
              <ul className="divide-y divide-slate-100">
                {section.items.map((item) => (
                  <li key={item.name} className="px-5 py-4">
                    {item.href ? (
                      <Link href={item.href} className="font-semibold text-violet-700 hover:underline">
                        {item.name}
                      </Link>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-xs text-slate-600">Planned</span>
                      </div>
                    )}
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {results.length === 0 && (
          <p role="status" className="mt-5 text-sm text-slate-600">
            No destinations match your search.
          </p>
        )}
      </div>
    </main>
  );
}