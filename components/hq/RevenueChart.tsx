/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN. */
"use client";

import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export type RevenuePoint = { month: string; revenue: number; subs: number };

const HONEY = "#C8881F";
const ALGAE = "#364A36";
const INK_SOFT = "#807A6F";
const LINE = "#D9D2C4";

export default function RevenueChart({ data }: { data: RevenuePoint[] }) {
  return (
    <div style={{ width: "100%", height: 280 }}>
      <ResponsiveContainer>
        <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
          <defs>
            <linearGradient id="honeyFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={HONEY} stopOpacity={0.28} />
              <stop offset="100%" stopColor={HONEY} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={LINE} strokeDasharray="0" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: INK_SOFT, fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: LINE }}
          />
          <YAxis
            yAxisId="rev"
            tick={{ fill: INK_SOFT, fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v: number) => `£${(v / 1000).toFixed(0)}k`}
            width={48}
          />
          <YAxis yAxisId="subs" hide />
          <Tooltip
            cursor={{ stroke: INK_SOFT, strokeWidth: 1 }}
            contentStyle={{
              background: "#F6F2EA",
              border: `1px solid ${LINE}`,
              borderRadius: 6,
              fontSize: 12,
              fontFamily: "var(--font-mono)",
              color: "#1A1815",
            }}
            formatter={(value, name) => {
              const n = Number(value);
              return name === "revenue"
                ? [`£${n.toLocaleString("en-GB")}`, "Revenue"]
                : [String(n), "Subscribers"];
            }}
          />
          <Area
            yAxisId="rev"
            type="monotone"
            dataKey="revenue"
            stroke={HONEY}
            strokeWidth={2}
            fill="url(#honeyFill)"
          />
          <Line
            yAxisId="subs"
            type="monotone"
            dataKey="subs"
            stroke={ALGAE}
            strokeWidth={2}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
