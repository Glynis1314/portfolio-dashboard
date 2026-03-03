function Skills() {
  const skills = [
    "Java",
    "Python",
    "React",
    "Django",
    "SQL",
    "Git",
    "HTML",
    "CSS",
  ];

  return (
    <section
      id="skills"
      className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
    >
      <h3 className="text-2xl font-semibold mb-8 text-[#1E293B]">
        Technical Skills
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-[#F1F5F9] px-4 py-3 rounded-lg text-center font-medium text-[#475569] hover:bg-[#E2E8F0] transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;