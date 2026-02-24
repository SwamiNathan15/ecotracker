import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Co2LineChart({ data }) {
  if (!data || data.length === 0) {
    return <p>No chart data</p>;
  }

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="co2"
          stroke="#00C896"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
