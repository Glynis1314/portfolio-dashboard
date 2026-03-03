function Projects() {
  return (
    <section id="projects">
      <h3 className="text-2xl font-semibold mb-6 text-[#1E293B]">
        Featured Projects
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <ProjectCard
          title="Local AI Agent"
          description="A locally running AI agent capable of executing intelligent tasks and automating workflows without relying on external cloud APIs."
          tech="Python, AI Agents, LLM Integration"
          github="https://github.com/Glynis1314/local-ai-agent"
          live="#"
        />

        <ProjectCard
          title="Quickbite"
          description="A web application where users input available ingredients and receive recipe suggestions dynamically. Designed with a clean UI and powered by Python backend logic."
          tech="HTML, CSS, Python"
          github="https://github.com/Glynis1314/Quickbite"
          live="#"
        />

        <ProjectCard
            title="Urbanroutee (Carpooling Platform)"
             description="Full-stack carpooling web application with user authentication, route matching, and trip coordination. Achieved Top 6 at Nexolve Hackathon."
            tech="React, Node.js, Express, MongoDB"
            github="https://github.com/Glynis1314/Urbanroutee"
            live="#"
        />

        <ProjectCard
            title="AI Resume Chatbot (TypeScript)"
             description="An AI-powered interactive resume built in TypeScript where users can ask natural language questions about a candidate’s experience, skills, and projects through a conversational interface."
            tech="TypeScript, AI Integration, Chat Interface"
            github="https://github.com/Glynis1314/ai-portfolio"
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