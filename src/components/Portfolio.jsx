import {
  FaGithub,
  FaGlobe,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Portfolio({ id }) {
  const projects = [
    {
      title: "VRO Funerals",
      description:
        "Complete funeral services platform with modern UI, service management, contact functionality, and responsive design.",
      tech: ["React", "Node.js", "Express", "PostgreSQL"],
      image: "./images/Firstp.jpg",
      github: "https://github.com/MphoJr/VRO_Funerals",
      website: "https://www.vro-funerals.co.za/",
    },
    {
      title: "NAOG Church Platform",
      description:
        "Community engagement and church management platform with dynamic content and modern user experience.",
      tech: ["React", "Node.js", "PostgreSQL"],
      image: "./images/Secondp.png",
      github: "https://github.com/MphoJr/NAOG_Frontend",
      website: "https://naog-frontend.vercel.app/",
    },
    {
      title: "CarFinders SA",
      description:
        "Vehicle marketplace featuring finance calculators, quote requests, dynamic forms, and lead generation.",
      tech: ["React", "Tailwind", "EmailJS"],
      image: "./images/Carfinders.png",
      github: "https://github.com/MphoJr/CarFinders",
      website: "https://carfinderssa.co.za/",
    },
    {
      title: "Snake Game",
      description:
        "Classic desktop game built with Python and Tkinter demonstrating game mechanics, collision detection, and event handling.",
      tech: ["Python", "Tkinter"],
      image: "./images/image.png",
      github: "https://github.com/MphoJr/Snake",
      website: null,
    },
    {
      title: "Weather App",
      description:
        "Desktop weather application with API integration, user-friendly interface, and real-time forecasting.",
      tech: ["Python", "Tkinter", "API"],
      image: "./images/Thirdp.png",
      github: "https://github.com/MphoJr/Weather_app",
      website: null,
    },
    {
      title: "Travel Bud",
      description:
        "Travel booking solution developed with ASP.NET MVC and SQL Server, providing booking and customer management.",
      tech: ["ASP.NET MVC", "C#", "SQL Server"],
      image: "./images/travelbud.png",
      github: "https://github.com/MphoJr/Travel_Bud",
      website: null,
    },
  ];

  return (
    <section
      id={id}
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm uppercase tracking-widest">
            Featured Work
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold">
            Project
            <span className="block text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text">
              Portfolio
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-zinc-400 text-lg">
            A collection of software solutions spanning web development,
            desktop applications, IT systems, and business platforms.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-cyan-500/50 transition-all duration-500 hover:-translate-y-3"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs border border-white/20">
                    Project
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FaCode className="text-cyan-400" />
                  <h3 className="text-2xl font-bold">
                    {project.title}
                  </h3>
                </div>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-500 transition-all"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 transition-all"
                    >
                      <FaGlobe />
                      Live Site
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-24 text-center">
          <div className="bg-zinc-900/40 border border-white/10 rounded-3xl p-10">
            <h3 className="text-3xl font-bold mb-4">
              More Projects Coming Soon 🚀
            </h3>

            <p className="text-zinc-400 max-w-2xl mx-auto">
              Currently building enterprise applications, reporting
              systems, community platforms, and full-stack solutions
              using React, ASP.NET, Node.js, PostgreSQL, and modern cloud
              technologies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}