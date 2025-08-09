import profileImg from "../assets/20220327153153_IMG_4028.JPG"; 
// adjust the path based on where Hero.jsx is located

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-blue-50 to-white px-4"
    >
      {/* Profile Image */}
      <img
  src={profileImg}
  alt="Thamin Ansari M"
  className="w-80 h-80 rounded-full shadow-lg mb-6 border-4 border-white object-cover transform scale-110 hover:scale-125 transition-transform duration-300"
/>



      {/* Name */}
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
        Hi, I'm <span className="text-blue-600">Thameen Ansari</span>
      </h1>

      {/* Tagline */}
      <p className="text-lg md:text-xl text-gray-700 max-w-xl mb-6">
        Full-Stack Developer passionate about building modern, efficient, and user-friendly applications.
      </p>

      {/* Skills */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {[
          "HTML",
          "CSS",
          "JavaScript",
          "React.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Tailwind CSS",
          "Git",
        ].map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium shadow-sm hover:bg-blue-200 transition"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <a
          href="#contact"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Hire Me
        </a>
        <a
          href="#projects"
          className="bg-gray-200 text-gray-900 px-6 py-3 rounded-lg shadow hover:bg-gray-300 transition"
        >
          View Projects
        </a>
      </div>
    </section>
  );
}
