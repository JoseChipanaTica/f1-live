"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { driverStandings, constructorStandings } from "@/data/standings";

const StandingsChart = dynamic(() => import("@/components/StandingsChart"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center rounded-xl bg-gray-900/50">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
        <p className="text-sm text-gray-400">Loading chart…</p>
      </div>
    </div>
  ),
});

type Tab = "drivers" | "constructors";

export default function StandingsPage() {
  const [tab, setTab] = useState<Tab>("drivers");

  return (
    <div className="flex h-screen flex-col bg-[#0a0a0f] text-white">
      {/* ── Header ──────────────────────────────────────── */}
      <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-sm font-black transition-transform hover:scale-105"
          >
            F1
          </Link>
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              Championship Standings
            </h1>
            <p className="text-xs text-gray-500">
              2026 Season — Full Progression
            </p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/"
            className="text-gray-400 transition-colors hover:text-white"
          >
            Circuits
          </Link>
          <span className="text-red-500 font-semibold">Standings</span>
        </nav>
      </header>

      {/* ── Tab Bar ─────────────────────────────────────── */}
      <div className="flex shrink-0 border-b border-white/10">
        {(["drivers", "constructors"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`relative px-6 py-3 text-sm font-semibold capitalize transition-colors ${
              tab === t ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {t}
            {tab === t && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600" />
            )}
          </button>
        ))}
      </div>

      {/* ── Content ─────────────────────────────────────── */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar Table */}
        <aside className="flex w-105 shrink-0 flex-col border-r border-white/10">
          <div className="border-b border-white/10 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-300">
              {tab === "drivers" ? "Driver Standings" : "Constructor Standings"}
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {tab === "drivers" ? <DriverTable /> : <ConstructorTable />}
          </div>
        </aside>

        {/* Chart Area */}
        <main className="flex min-w-0 flex-1 flex-col p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-300">
              Season Progression — Points After Each Round
            </h3>
          </div>
          <div className="flex-1 rounded-xl border border-white/10 bg-[#12121f] p-3">
            {tab === "drivers" ? (
              <StandingsChart
                standings={driverStandings}
                mode="drivers"
                visibleCount={10}
              />
            ) : (
              <StandingsChart
                standings={constructorStandings}
                mode="constructors"
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ── Driver Table ────────────────────────────────────────── */

function DriverTable() {
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-white/10 text-xs text-gray-500">
          <th className="px-4 py-2.5 font-medium">#</th>
          <th className="py-2.5 font-medium">Driver</th>
          <th className="py-2.5 font-medium">Team</th>
          <th className="py-2.5 pr-4 text-right font-medium">PTS</th>
          <th className="py-2.5 pr-4 text-right font-medium">W</th>
          <th className="py-2.5 pr-4 text-right font-medium">POD</th>
        </tr>
      </thead>
      <tbody>
        {driverStandings.map((d, i) => (
          <tr
            key={d.shortName}
            className={`border-b border-white/5 transition-colors hover:bg-white/5 ${
              i < 3 ? "bg-white/2" : ""
            }`}
          >
            <td className="px-4 py-2.5">
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  i === 0
                    ? "bg-yellow-500/20 text-yellow-400"
                    : i === 1
                      ? "bg-gray-400/20 text-gray-300"
                      : i === 2
                        ? "bg-amber-600/20 text-amber-500"
                        : "text-gray-500"
                }`}
              >
                {d.position}
              </span>
            </td>
            <td className="py-2.5">
              <div className="flex items-center gap-2">
                <span
                  className="h-5 w-1 rounded-full"
                  style={{ backgroundColor: d.teamColor }}
                />
                <div>
                  <p className="font-semibold leading-tight">{d.shortName}</p>
                  <p className="text-[11px] text-gray-500">{d.driver}</p>
                </div>
              </div>
            </td>
            <td className="py-2.5 text-xs text-gray-400">{d.team}</td>
            <td className="py-2.5 pr-4 text-right font-bold tabular-nums">
              {d.points}
            </td>
            <td className="py-2.5 pr-4 text-right tabular-nums text-gray-400">
              {d.wins}
            </td>
            <td className="py-2.5 pr-4 text-right tabular-nums text-gray-400">
              {d.podiums}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ── Constructor Table ───────────────────────────────────── */

function ConstructorTable() {
  const leader = constructorStandings[0].points;

  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-white/10 text-xs text-gray-500">
          <th className="px-4 py-2.5 font-medium">#</th>
          <th className="py-2.5 font-medium">Team</th>
          <th className="py-2.5 pr-4 text-right font-medium">PTS</th>
          <th className="py-2.5 pr-4 text-right font-medium">GAP</th>
        </tr>
      </thead>
      <tbody>
        {constructorStandings.map((c, i) => {
          const gap = leader - c.points;
          return (
            <tr
              key={c.team}
              className={`border-b border-white/5 transition-colors hover:bg-white/5 ${
                i < 3 ? "bg-white/2" : ""
              }`}
            >
              <td className="px-4 py-2.5">
                <span
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                    i === 0
                      ? "bg-yellow-500/20 text-yellow-400"
                      : i === 1
                        ? "bg-gray-400/20 text-gray-300"
                        : i === 2
                          ? "bg-amber-600/20 text-amber-500"
                          : "text-gray-500"
                  }`}
                >
                  {c.position}
                </span>
              </td>
              <td className="py-2.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-5 rounded-sm"
                    style={{ backgroundColor: c.color }}
                  />
                  <span className="font-semibold">{c.team}</span>
                </div>
              </td>
              <td className="py-2.5 pr-4 text-right font-bold tabular-nums">
                {c.points}
              </td>
              <td className="py-2.5 pr-4 text-right tabular-nums text-gray-500">
                {gap === 0 ? "—" : `−${gap}`}
              </td>
              {/* Points bar */}
              <td className="hidden py-2.5 pr-4 lg:table-cell">
                <div className="h-2 w-full rounded-full bg-white/5">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${(c.points / leader) * 100}%`,
                      backgroundColor: c.color,
                    }}
                  />
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
