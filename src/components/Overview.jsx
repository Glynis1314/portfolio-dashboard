import { SiLeetcode } from "react-icons/si";

function Overview() {
  return (
    <section
      id="overview"
      className="bg-white p-10 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
    >
      <h2 className="text-4xl font-bold text-[#0F766E] leading-tight">
        Hi, I'm Glynis 👋
      </h2>

      <p className="mt-3 text-xl font-semibold text-[#1E293B]">
        Aspiring Software Developer
      </p>

      <p className="mt-6 text-[#64748B] max-w-3xl leading-relaxed">
        I build scalable web applications, solve complex Data Structures
        problems, and explore AI-driven systems. I’m passionate about writing
        clean code, learning new technologies, and continuously improving as a
        developer.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        {/* Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="bg-[#0F766E] text-white px-6 py-3 rounded-lg hover:bg-[#115E59] transition duration-200"
        >
          Download Resume
        </a>

        {/* GitHub Button */}
        <a
          href="https://github.com/Glynis1314"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-[#0F766E] text-[#0F766E] px-6 py-3 rounded-lg hover:bg-[#E6FFFA] transition duration-200"
        >
          View GitHub
        </a>
        <a
          href="https://leetcode.com/u/Glynis1/"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-[#0F766E] text-[#0F766E] px-6 py-3 rounded-lg hover:bg-[#E6FFFA] transition duration-200"
        >
           <SiLeetcode size={18} />
           LeetCode Profile
         </a>

      </div>
    </section>
  );
}

export default Overview;