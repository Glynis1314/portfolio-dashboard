function Projects() {
  return (
    <section id="projects">
      <h3 className="text-2xl font-semibold mb-6 text-[#1E293B]">
        Featured Projects
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectCard
          title="Fraud Detection System"
          description="Machine learning model to detect fraudulent financial transactions using classification algorithms."
          tech="Python, Scikit-learn, Pandas"
          github="https://github.com/YOUR_USERNAME/fraud-detection"
          live="#"
        />

        <ProjectCard
          title="Django Web Application"
          description="Full-stack web application built using Django with authentication and database integration."
          tech="Django, SQLite, HTML, CSS"
          github="https://github.com/YOUR_USERNAME/django-project"
          live="#"
        />
      </div>
    </section>
  );
}

function ProjectCard({ title, description, tech, github, live }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition duration-300 flex flex-col justify-between">
      <div>
        <h4 className="text-lg font-bold text-[#0F766E]">
          {title}
        </h4>

        <p className="mt-3 text-[#64748B] leading-relaxed">
          {description}
        </p>

        <p className="mt-4 text-sm text-[#475569] font-medium">
          Tech: {tech}
        </p>
      </div>

      <div className="mt-6 flex gap-3">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#0F766E] text-white px-4 py-2 rounded-lg hover:bg-[#115E59] transition duration-200 text-sm"
        >
          GitHub
        </a>

        {live !== "#" && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#0F766E] text-[#0F766E] px-4 py-2 rounded-lg hover:bg-[#E6FFFA] transition duration-200 text-sm"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}

export default Projects;