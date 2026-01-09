import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
        </span>
        Available for new projects
      </div>

      {/* Main Heading */}
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
        Hi, I'm{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">
          Vansh Vagadia
        </span>
      </h1>

      {/* Subtitle */}
      <h2 className="text-xl sm:text-2xl text-gray-600 mt-4 font-medium">
        MERN Stack Developer
      </h2>

      {/* Description */}
      <p className="max-w-2xl text-gray-500 mt-6 text-lg leading-relaxed">
        I build clean, scalable, and user-friendly web applications using
        modern technologies like{" "}
        <span className="text-gray-700 font-medium">React</span>,{" "}
        <span className="text-gray-700 font-medium">Node.js</span>, and{" "}
        <span className="text-gray-700 font-medium">MongoDB</span>.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3.5 rounded-lg font-medium hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Hire Me
        </Link>

        <a
          href="https://github.com/Vansh160205?tab=repositories"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
        >
          View Projects
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>

      {/* Tech Stack */}
      <div className="mt-16 pt-8 border-t border-gray-200 w-full max-w-xl">
        <p className="text-sm text-gray-500 mb-4">Technologies I work with</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {["React", "Node.js", "MongoDB", "TypeScript", "Tailwind CSS"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 hover:border-gray-300 hover:shadow-sm transition-all"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Landing;