import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function DSAChart() {
  const data = [
    { name: "Arrays", value: 40 },
    { name: "Strings", value: 30 },
    { name: "Trees", value: 20 },
    { name: "Graphs", value: 15 },
    { name: "DP", value: 25 },
  ];

  const COLORS = ["#0F766E", "#14B8A6", "#2DD4BF", "#5EEAD4", "#99F6E4"];

  return (
    <section className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition duration-300">
      <h3 className="text-2xl font-semibold mb-8 text-[#1E293B]">
        DSA Practice Distribution
      </h3>

      <div className="w-full h-80">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              outerRadius={120}
              label
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default DSAChart;