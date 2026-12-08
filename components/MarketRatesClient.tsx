'use client';

import { useMemo, useState } from 'react';
import type { MarketRateRow } from '@/lib/noida-market-data';

interface MarketRatesClientProps {
  rows: MarketRateRow[];
}

const SEGMENTS = ['All', 'Luxury', 'Mid-Segment', 'Plots', 'Commercial'] as const;

export default function MarketRatesClient({ rows }: MarketRatesClientProps) {
  const [segment, setSegment] = useState<(typeof SEGMENTS)[number]>('All');

  const filtered = useMemo(() => {
    if (segment === 'All') return rows;
    return rows.filter((row) => row.segment === segment);
  }, [rows, segment]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter market rates by segment"
        className="inline-flex items-center gap-1 p-1 bg-[#F7F7F5] border border-[#E5E5E2] rounded-lg overflow-x-auto max-w-full"
      >
        {SEGMENTS.map((item) => {
          const active = segment === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSegment(item)}
              className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-[#111315] shadow-xs border border-[#E5E5E2]'
                  : 'text-[#525860] hover:text-[#111315]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-x-auto rounded-lg border border-[#E5E5E2] bg-white">
        <table className="w-full min-w-[720px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#E5E5E2] bg-[#F7F7F5] text-xs font-semibold text-[#373D45]">
              <th className="py-3.5 px-4">Sector / Pocket</th>
              <th className="py-3.5 px-4">Corridor</th>
              <th className="py-3.5 px-4">Segment</th>
              <th className="py-3.5 px-4">Q4 2026 Rate Range</th>
              <th className="py-3.5 px-4">Rental Yield</th>
              <th className="py-3.5 px-4">YoY Trend</th>
              <th className="py-3.5 px-4">Registry Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ECECE8] text-sm">
            {filtered.map((row) => (
              <tr
                key={`${row.sector}-${row.segment}`}
                className="hover:bg-[#FAFAF8] transition-colors"
              >
                <td className="py-4 px-4 font-medium text-[#111315]">
                  {row.sector}
                </td>
                <td className="py-4 px-4 text-[#525860]">{row.corridor}</td>
                <td className="py-4 px-4 text-[#525860]">{row.segment}</td>
                <td className="py-4 px-4 font-mono tabular-nums text-[#111315]">
                  {row.avgRate}
                </td>
                <td className="py-4 px-4 font-mono tabular-nums text-[#373D45]">
                  {row.rentalYield}
                </td>
                <td className="py-4 px-4 font-mono tabular-nums font-medium text-[#14532D]">
                  {row.yoyChange}
                </td>
                <td className="py-4 px-4 text-xs text-[#525860]">
                  {row.registryStatus}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
