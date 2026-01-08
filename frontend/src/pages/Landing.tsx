import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <section className="flex flex-col items-center text-center mt-20 gap-6">
      <h1 className="text-4xl md:text-5xl font-bold">
        Hi, I’m <span className="text-blue-600">Your Name</span>
      </h1>

      <h2 className="text-xl md:text-2xl text-gray-600">
        MERN Stack Developer
      </h2>

      <p className="max-w-2xl text-gray-500">
        I build clean, scalable, and user-friendly web applications using
        modern technologies like React, Node.js, and MongoDB.
      </p>

      <Link
        to="/contact"
        className="mt-4 inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
      >
        Hire Me
      </Link>
    </section>
  );
};

export default Landing;
