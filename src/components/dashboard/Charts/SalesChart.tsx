"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SalesByMonth } from "@/types";

interface SalesChartProps {
  data: SalesByMonth[];
}

export function SalesChart({ data }: SalesChartProps) {
  // Datos simulados si el backend no devuelve nada aún
  const chartData = data.length > 0 ? data : [
    { month: "Ene", total: 1200 },
    { month: "Feb", total: 1900 },
    { month: "Mar", total: 1500 },
    { month: "Abr", total: 2200 },
    { month: "May", total: 2800 },
    { month: "Jun", total: 3100 },
  ];

  return (
    <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/60 col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-slate-200">
          Ingresos Recientes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey="month" 
                stroke="#64748b" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#1e293b",
                  borderRadius: "8px",
                  color: "#f8fafc"
                }}
                itemStyle={{ color: "#818cf8" }}
              />
              <Area
                type="monotone"
                dataKey="total"
                stroke="#6366f1"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorTotal)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
