import { useState } from "react";

function Sidebar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Overview", id: "overview" },
    { name: "Stats", id: "stats" },
    { name: "Experience", id: "experience" },
    { name: "Leadership", id: "leadership" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },

  ];

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpen(false);
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 w-full flex justify-between items-center p-4 bg-white border-b border-gray-200 z-50">
        <h1 className="font-bold text-[#0F766E]">
          Glynis Dmello
        </h1>

        <button
          onClick={() => setOpen(!open)}
          className="text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-[#E2E8F0] border-r border-gray-200 p-6 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 z-40`}
      >
        <h1 className="text-2xl font-bold text-[#0F766E] mb-12 hidden md:block">
          Glynis Dmello
        </h1>

        <ul className="space-y-4 text-[#475569] font-medium mt-16 md:mt-0">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleScroll(item.id)}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-white hover:text-[#0F766E] transition duration-200"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

export default Sidebar;