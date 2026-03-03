import Sidebar from "../components/Sidebar";
import Overview from "../components/Overview";
import Stats from "../components/Stats";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Leadership from "../components/Leadership";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#EEF2F7] text-[#1E293B]">
      <Sidebar />

      {/* Main Content */}
      <main className="md:ml-64 pt-20 md:pt-10 p-6 md:p-10">
        <div className="max-w-6xl mx-auto space-y-10">
          <Overview />
          <Stats />
          <Experience />
          <Leadership />
          <Skills />
          <Projects />
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;