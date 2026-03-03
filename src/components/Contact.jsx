function Contact() {
  return (
    <section
      id="contact"
      className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition duration-300"
    >
      <h3 className="text-xl font-semibold mb-6 text-[#1E293B]">
        Contact
      </h3>

      <div className="space-y-3 text-[#475569]">
        <p>
          <span className="font-medium text-[#1E293B]">Email:</span>{" "}
          <a
            href="mailto:glynisdarryldmello@gmail.com"
            className="text-[#0F766E] hover:underline"
          >
            glynisdarryldmello@gmail.com
          </a>
        </p>

        <p>
          <span className="font-medium text-[#1E293B]">GitHub:</span>{" "}
          <a
            href="https://github.com/Glynis1314"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F766E] hover:underline"
          >
            github.com/Glynis1314
          </a>
        </p>

        <p>
          <span className="font-medium text-[#1E293B]">LinkedIn:</span>{" "}
          <a
            href="https://www.linkedin.com/in/glynisdmello/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F766E] hover:underline"
          >
            linkedin.com/in/glynisdmello
          </a>
        </p>


        <p>
          <span className="font-medium text-[#1E293B]">LeetCode:</span>{" "}
          <a
            href="https://leetcode.com/u/Glynis1/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F766E] hover:underline"
           >
             leetcode.com/u/Glynis1
           </a>
        </p>

      </div>
    </section>
  );
}

export default Contact;