import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function Skills() {
  const data = [
    { name: "Java", level: 85 },
    { name: "Python", level: 80 },
    { name: "React", level: 75 },
    { name: "Django", level: 70 },
    { name: "SQL", level: 78 },
    { name: "Git", level: 82 },
  ];

  return (
    <section
      id="skills"
      className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
    >
      <h3 className="text-2xl font-semibold mb-8 text-[#1E293B]">
        Technical Skills Overview
      </h3>

      <div className="w-full h-80">
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#64748B" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="level" fill="#0F766E" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default Skills;