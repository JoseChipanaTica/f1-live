"use client";

import { Circuit } from "@/data/circuits";

interface CircuitListProps {
  circuits: Circuit[];
  selectedCircuit: Circuit | null;
  onCircuitSelect: (circuit: Circuit) => void;
}

export default function CircuitList({
  circuits,
  selectedCircuit,
  onCircuitSelect,
}: CircuitListProps) {
  const today = new Date();

  const getStatus = (dateStr: string) => {
    const raceDate = new Date(dateStr);
    const diff = raceDate.getTime() - today.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return { label: "Completed", color: "text-gray-500" };
    if (days <= 7)
      return {
        label: `In ${days} day${days !== 1 ? "s" : ""}`,
        color: "text-green-400",
      };
    return {
      label: raceDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      color: "text-gray-400",
    };
  };

  return (
    <div className="flex flex-col gap-1.5 overflow-y-auto pr-1">
      {circuits.map((circuit) => {
        const status = getStatus(circuit.date);
        const isSelected = selectedCircuit?.id === circuit.id;

        return (
          <button
            key={circuit.id}
            onClick={() => onCircuitSelect(circuit)}
            className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all ${
              isSelected
                ? "bg-red-600/20 ring-1 ring-red-500/50"
                : "hover:bg-white/5"
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                isSelected
                  ? "bg-red-600 text-white"
                  : "bg-white/10 text-gray-400 group-hover:bg-white/15"
              }`}
            >
              {circuit.round}
            </div>
            <div className="min-w-0 flex-1">
              <p
                className={`truncate text-sm font-medium ${
                  isSelected ? "text-white" : "text-gray-300"
                }`}
              >
                {circuit.location}
              </p>
              <p className="truncate text-xs text-gray-500">
                {circuit.country}
              </p>
            </div>
            <span className={`shrink-0 text-xs font-medium ${status.color}`}>
              {status.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
