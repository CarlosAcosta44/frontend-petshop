"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TopProduct } from "@/types";

interface TopProductsChartProps {
  data: TopProduct[];
}

export function TopProductsChart({ data }: TopProductsChartProps) {
  const chartData = data.length > 0 ? data : [
    { product__name: "Comida Perro", total_sold: 120 },
    { product__name: "Juguete Gato", total_sold: 98 },
    { product__name: "Arena Gato", total_sold: 86 },
    { product__name: "Collar", total_sold: 45 },
  ];

  return (
    <Card className="bg-slate-900/40 backdrop-blur-xl border-slate-800/60 col-span-1">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-slate-200">
          Top Productos
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
              <XAxis type="number" stroke="#64748b" fontSize={12} axisLine={false} tickLine={false} />
              <YAxis 
                type="category" 
                dataKey="product__name" 
                stroke="#cbd5e1" 
                fontSize={12} 
                axisLine={false} 
                tickLine={false}
                width={100}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#1e293b",
                  borderRadius: "8px",
                  color: "#f8fafc"
                }}
                cursor={{ fill: '#1e293b', opacity: 0.4 }}
              />
              <Bar dataKey="total_sold" radius={[0, 4, 4, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? "#a855f7" : "#6366f1"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
