"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#22c55e",
  "#3b82f6",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];

export default function ExpensePieChart({
  data,
}: {
  data: any[];
}) {
  return (
    <div className="border rounded-lg p-4">

      <h2 className="text-xl font-bold mb-4">
        Expense Breakdown
      </h2>

      <ResponsiveContainer
        width="100%"
        height={300}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label={({ percent }) =>
              `${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) => [`₹${value}`, "Amount"]}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="mt-6 border rounded-lg p-4">
        <h3 className="font-semibold text-lg mb-4">
          Category Breakdown
        </h3>

        {data.map((item, index) => {
          const total = data.reduce(
            (sum, d) => sum + d.value,
            0
          );

          const percentage = Math.round(
            (item.value / total) * 100
          );

          return (
            <div
              key={item.name}
              className="flex items-center justify-between py-3 border-b last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{
                    backgroundColor:
                      COLORS[index % COLORS.length],
                  }}
                />

                <span className="font-medium">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-6">
                <span className="font-semibold">
                  ₹{item.value}
                </span>

                <span className="text-gray-500 min-w-[50px] text-right">
                  {percentage}%
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}