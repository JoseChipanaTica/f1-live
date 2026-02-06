"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { circuits } from "@/data/circuits";
import { Circuit } from "@/data/circuits";
import CircuitList from "@/components/CircuitList";

const CircuitMap = dynamic(() => import("@/components/CircuitMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center rounded-xl bg-gray-900/50">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-red-600 border-t-transparent" />
        <p className="text-sm text-gray-400">Loading circuit map…</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [selectedCircuit, setSelectedCircuit] = useState<Circuit | null>(null);

  return (
    <div className="flex h-screen flex-col bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-sm font-black">
            F1
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">
              F1 Live Circuits
            </h1>
            <p className="text-xs text-gray-500">
              2026 Season — {circuits.length} Grand Prix
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <nav className="flex items-center gap-4 text-sm mr-4">
            <span className="text-red-500 font-semibold">Circuits</span>
            <Link
              href="/standings"
              className="text-gray-400 transition-colors hover:text-white"
            >
              Standings
            </Link>
          </nav>
          <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
          Live Tracking
        </div>
      </header>

      {/* Main */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="flex w-80 shrink-0 flex-col border-r border-white/10">
          <div className="border-b border-white/10 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-300">
              Race Calendar
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <CircuitList
              circuits={circuits}
              selectedCircuit={selectedCircuit}
              onCircuitSelect={setSelectedCircuit}
            />
          </div>
        </aside>

        {/* Map Area */}
        <main className="relative flex min-w-0 flex-1 flex-col">
          <div className="flex-1 p-3">
            <CircuitMap
              circuits={circuits}
              selectedCircuit={selectedCircuit}
              onCircuitSelect={setSelectedCircuit}
            />
          </div>

          {/* Circuit Detail Card */}
          {selectedCircuit && (
            <div className="absolute bottom-6 left-6 z-1000 w-80 rounded-xl border border-white/10 bg-[#0a0a0f]/90 p-5 shadow-2xl backdrop-blur-md">
              <button
                onClick={() => setSelectedCircuit(null)}
                className="absolute right-3 top-3 text-gray-500 hover:text-white"
              >
                ✕
              </button>
              <p className="text-xs font-bold uppercase tracking-widest text-red-500">
                Round {selectedCircuit.round}
              </p>
              <h3 className="mt-1 text-lg font-bold">{selectedCircuit.name}</h3>
              <p className="text-sm text-gray-400">
                {selectedCircuit.location}, {selectedCircuit.country}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-white/5 p-2.5 text-center">
                  <p className="text-xs text-gray-500">Date</p>
                  <p className="mt-0.5 text-sm font-semibold">
                    {new Date(selectedCircuit.date).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                      },
                    )}
                  </p>
                </div>
                <div className="rounded-lg bg-white/5 p-2.5 text-center">
                  <p className="text-xs text-gray-500">Laps</p>
                  <p className="mt-0.5 text-sm font-semibold">
                    {selectedCircuit.laps}
                  </p>
                </div>
                <div className="rounded-lg bg-white/5 p-2.5 text-center">
                  <p className="text-xs text-gray-500">Length</p>
                  <p className="mt-0.5 text-sm font-semibold">
                    {selectedCircuit.circuitLength}
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-400">
                📍 GPS: {selectedCircuit.lat.toFixed(4)}°,{" "}
                {selectedCircuit.lng.toFixed(4)}°
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
