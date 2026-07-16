import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { auriculares } from "../../db/arrays";

const COLORS = ["#4f46e5", "#10b981", "#f59e0b", "#ef4444", "#06b6d4"];

function Barras() {
  return (
    <div className="contenedorgrafico">
      <div className="contenedorbarra">
        <h3>Gráfico de barras</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={auriculares}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="nombre" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="precio" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="contenedortorta">
        <h3>Gráfico de torta</h3>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie
              data={auriculares}
              dataKey="precio"
              nameKey="nombre"
              outerRadius={90}
              label
            >
              {auriculares.map((entry, index) => (
                <Cell key={entry.codigo} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Barras;
