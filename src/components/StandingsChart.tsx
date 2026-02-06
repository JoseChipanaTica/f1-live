"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { roundLabels } from "@/data/standings";
import type { DriverStanding, ConstructorStanding } from "@/data/standings";

/* ──────────────────────────────────────────────────────────
   Shared chart for both driver and constructor progression.
   ────────────────────────────────────────────────────────── */

interface StandingsChartProps {
  standings: (DriverStanding | ConstructorStanding)[];
  mode: "drivers" | "constructors";
  /** How many lines to show (top N). Defaults to 10 for drivers, all for constructors. */
  visibleCount?: number;
}

export default function StandingsChart({
  standings,
  mode,
  visibleCount,
}: StandingsChartProps) {
  const count = visibleCount ?? (mode === "drivers" ? 10 : standings.length);
  const visible = standings.slice(0, count);

  /* Build recharts data: one object per round */
  const data = roundLabels.map((label, i) => {
    const row: Record<string, string | number> = { round: label };
    for (const entry of visible) {
      const key =
        mode === "drivers"
          ? (entry as DriverStanding).shortName
          : (entry as ConstructorStanding).team;
      row[key] = entry.progression[i] ?? 0;
    }
    return row;
  });

  const getColor = (entry: DriverStanding | ConstructorStanding) =>
    mode === "drivers"
      ? (entry as DriverStanding).teamColor
      : (entry as ConstructorStanding).color;

  const getKey = (entry: DriverStanding | ConstructorStanding) =>
    mode === "drivers"
      ? (entry as DriverStanding).shortName
      : (entry as ConstructorStanding).team;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{ top: 16, right: 24, bottom: 8, left: 8 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis
          dataKey="round"
          tick={{ fontSize: 11, fill: "#6b7280" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
          interval={0}
          angle={-45}
          textAnchor="end"
          height={50}
        />
        <YAxis
          tick={{ fontSize: 11, fill: "#6b7280" }}
          tickLine={false}
          axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
          width={45}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#1a1a2e",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "10px",
            fontSize: 12,
            color: "#fff",
          }}
          itemStyle={{ padding: "2px 0" }}
          labelStyle={{ fontWeight: 700, marginBottom: 4 }}
        />
        <Legend
          wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          iconType="plainline"
          iconSize={14}
        />
        {visible.map((entry, idx) => (
          <Line
            key={getKey(entry)}
            type="monotone"
            dataKey={getKey(entry)}
            stroke={getColor(entry)}
            strokeWidth={idx < 3 ? 2.5 : 1.5}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 0 }}
            opacity={idx < 3 ? 1 : 0.7}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
