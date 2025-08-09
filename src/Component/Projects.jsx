const projects = [
  {
    title: "FinTrack – Income & Expense Tracker",
    desc: "Track income and expenses with CRUD features and filters.",
    github: "https://github.com/ThaminAnsariM/Guvi_Project_4_CRUD",
    live: "https://zingy-dango-6c118e.netlify.app",
  },
  {
    title: "Notes App",
    desc: "A simple and intuitive notes app to create, edit, and delete notes.",
    github: "https://github.com/ThaminAnsariM/Guvi_miniProject_Notesapp",
    live: "https://marvelous-malabi-575d50.netlify.app",
  },
  {
    title: "Movie Ticket Booking System",
    desc: "Search movies, book seats, and process payments.",
    github: [
      "https://github.com/ThaminAnsariM/React_MovieNest_capstone_project",
      "https://github.com/ThaminAnsariM/Node_MovieNest_capstone_project"
    ],
    live: "https://unrivaled-travesseiro-4f0394.netlify.app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="bg-white shadow-lg rounded-lg p-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-gray-600">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-4">
                {Array.isArray(p.github) ? (
                  p.github.map((link, idx) => (
                    <a
                      key={idx}
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      GitHub {idx + 1}
                    </a>
                  ))
                ) : (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    GitHub
                  </a>
                )}
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="text-orange-500 hover:underline"
                >
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
