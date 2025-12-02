import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const DailyPointsChart = ({ data }) => {
  return (
    <div style={{ width: "100%", height: 250 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid stroke="#333" />
          <XAxis dataKey="date" stroke="#2c9089" />
          <YAxis stroke="#2c9089" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="points"
            stroke="#2c9089"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DailyPointsChart;
