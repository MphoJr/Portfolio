import {
  FaGraduationCap,
  FaLaptopCode,
  FaAward,
} from "react-icons/fa";

export default function Education({ id }) {
  const qualifications = [
    {
      institution: "Nelson Mandela University",
      qualification: "Higher Certificate in IT User Support",
      period: "2020 - 2021",
      icon: <FaAward />,
      color: "from-cyan-500 to-blue-500",
      description:
        "Built a strong foundation in technical support, troubleshooting, system maintenance, networking fundamentals, and customer-focused IT services.",
      highlights: [
        "User Support",
        "Technical Troubleshooting",
        "System Maintenance",
        "Networking Fundamentals",
      ],
    },
    {
      institution: "Nelson Mandela University",
      qualification: "Diploma in IT Software Development",
      period: "2021 - 2024",
      icon: <FaLaptopCode />,
      color: "from-purple-500 to-pink-500",
      description:
        "Developed practical and theoretical expertise in software engineering, programming, database systems, system analysis, networking, and cybersecurity.",
      highlights: [
        "Software Development",
        "Database Design",
        "Programming",
        "Cybersecurity",
      ],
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
            Academic Journey
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold">
            My
            <span className="block text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text">
              Education
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-zinc-400 text-lg">
            Building a strong academic foundation in IT support, software
            engineering, cybersecurity, networking, and modern application
            development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-500 via-purple-500 to-pink-500 hidden lg:block" />

          {qualifications.map((item, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-20 ${
                index % 2 === 0
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              } flex-col`}
            >
              {/* Timeline Indicator */}
              <div
                className={`hidden lg:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-r ${item.color} items-center justify-center text-2xl border-4 border-black`}
              >
                {item.icon}
              </div>

              {/* Card */}
              <div className="lg:w-[45%] w-full">
                <div className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2">
                  
                  <span
                    className={`inline-flex px-4 py-2 rounded-full text-sm mb-6 bg-gradient-to-r ${item.color}`}
                  >
                    {item.period}
                  </span>

                  <h3 className="text-3xl font-bold">
                    {item.institution}
                  </h3>

                  <h4 className="text-xl text-cyan-400 mt-2 mb-6">
                    {item.qualification}
                  </h4>

                  <p className="text-zinc-300 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {item.highlights.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:w-[10%]" />
            </div>
          ))}
        </div>

        {/* Achievement Section */}
        <div className="mt-20">
          <div className="bg-zinc-900/40 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl">
            <FaGraduationCap className="text-6xl text-cyan-400 mx-auto mb-6" />

            <h3 className="text-3xl font-bold mb-4">
              Continuous Learning
            </h3>

            <p className="text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              My academic background has provided the technical foundation
              that supports my current roles in Software Development,
              IT Support, Service Desk Operations, and Field Service
              Engineering. I remain committed to continuous learning and
              staying up to date with emerging technologies and best
              practices.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="text-4xl font-bold text-cyan-400">2</h3>
            <p className="text-zinc-400 mt-2">Qualifications</p>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="text-4xl font-bold text-purple-400">5+</h3>
            <p className="text-zinc-400 mt-2">Years Learning</p>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="text-4xl font-bold text-green-400">IT</h3>
            <p className="text-zinc-400 mt-2">Specialization</p>
          </div>

          <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 text-center">
            <h3 className="text-4xl font-bold text-orange-400">NQF 6</h3>
            <p className="text-zinc-400 mt-2">Highest Qualification</p>
          </div>
        </div>
      </div>
    </section>
  );
}