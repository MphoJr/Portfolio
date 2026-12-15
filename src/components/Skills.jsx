export default function Skills({ id }) {
  const skillGroups = [
    {
      title: "Languages",
      icon: "💻",
      color: "from-blue-500 to-cyan-500",
      skills: [
        "Python",
        "C#",
        "SQL",
        "C/C++",
        "JavaScript",
        "HTML",
        "CSS",
        "Java",
      ],
    },
    {
      title: "Frameworks",
      icon: "⚡",
      color: "from-purple-500 to-pink-500",
      skills: ["React", "ASP.NET", "Node.js", "Express.js"],
    },
    {
      title: "Libraries & Tools",
      icon: "📚",
      color: "from-green-500 to-emerald-500",
      skills: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Prisma",
        "Git",
        "GitHub",
        "PostgreSQL",
        "VS Code",
      ],
    },
    {
      title: "IT & Technical Skills",
      icon: "🛠️",
      color: "from-orange-500 to-red-500",
      skills: [
        "Troubleshooting",
        "Networking",
        "Operating Systems",
        "Database Management",
        "Cybersecurity",
        "Cloud Computing",
        "Version Control",
        "System Configuration",
        "Service Desk Support",
        "Field Service Engineering",
        "Hardware Support",
        "Active Directory",
      ],
    },
  ];

  return (
    <section
      id={id}
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm uppercase tracking-widest">
            Technologies & Expertise
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold">
            My
            <span className="block text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text">
              Skills
            </span>
          </h2>

          <p className="mt-6 text-zinc-400 max-w-3xl mx-auto text-lg">
            Combining software development, IT support, field services,
            networking, and modern web technologies to deliver practical
            technology solutions.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid lg:grid-cols-2 gap-8">
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-center gap-4 mb-8">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${group.color} flex items-center justify-center text-2xl`}
                >
                  {group.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-cyan-500 hover:text-cyan-400 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-cyan-400">8+</h3>
            <p className="text-zinc-400 mt-2">Languages</p>
          </div>

          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-purple-400">4+</h3>
            <p className="text-zinc-400 mt-2">Frameworks</p>
          </div>

          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-green-400">10+</h3>
            <p className="text-zinc-400 mt-2">Tools</p>
          </div>

          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-2xl p-6">
            <h3 className="text-4xl font-bold text-orange-400">12+</h3>
            <p className="text-zinc-400 mt-2">IT Skills</p>
          </div>
        </div>
      </div>
    </section>
  );
}