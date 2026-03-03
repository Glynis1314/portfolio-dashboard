function Experience() {
  return (
    <section
      id="experience"
      className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition duration-300"
    >
      <h3 className="text-2xl font-semibold mb-6 text-[#1E293B]">
        Professional Experience
      </h3>

      <div>
        <h4 className="text-lg font-bold text-[#0F766E]">
          Web Development Intern — DBCL
        </h4>

        <p className="text-sm text-[#64748B] mt-1">
          Nov 2025 – Present · Mumbai
        </p>

        <ul className="mt-4 space-y-3 text-[#475569] list-disc list-inside">
          <li>
            Developed a comprehensive <strong>CO-PO Attainment Management System</strong>
            to automate Outcome Based Education (OBE) processes for academic institutions.
          </li>

          <li>
            Implemented Course Outcome (CO) and Program Outcome (PO)
            calculation logic aligned with NBA accreditation standards.
          </li>

          <li>
            Designed role-based dashboards (Teacher, HOD, Principal)
            using Django with secure authentication and RBAC.
          </li>

          <li>
            Built CSV-based marks upload system with automated attainment
            computation and real-time performance analytics.
          </li>

          <li>
            Integrated reporting modules and department-level gap analysis
            to support academic quality improvement initiatives.
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Experience;