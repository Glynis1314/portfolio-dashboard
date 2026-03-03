function Stats() {
  const stats = [
    { title: "Projects", value: "3" },
    { title: "DSA Solved", value: "150+" },
    { title: "Technologies", value: "8+" },
    { title: "Certifications", value: "2" },
  ];

  return (
    <section id="stats">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
          >
            <h3 className="text-[#64748B] text-sm uppercase tracking-wide">
              {item.title}
            </h3>

            <p className="text-3xl font-bold text-[#0F766E] mt-3">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;