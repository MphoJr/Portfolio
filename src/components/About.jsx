import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaTools,
} from "react-icons/fa";

export default function About({ id }) {
  return (
    <section
      id={id}
      className="relative min-h-screen py-24 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm uppercase tracking-widest">
            About Me
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold">
            Turning Ideas Into
            <span className="block text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text">
              Digital Solutions
            </span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div>
            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h3 className="text-3xl font-bold mb-6">
                Hi, I'm Mpho 👋
              </h3>

              <p className="text-zinc-300 leading-relaxed text-lg mb-6">
                I am a Software Developer and IT Professional with a
                Diploma in IT Software Development from Nelson Mandela
                University. My experience spans software development,
                technical support, field services, networking, and
                cybersecurity.
              </p>

              <p className="text-zinc-300 leading-relaxed text-lg mb-6">
                I enjoy building modern applications using React,
                ASP.NET, Node.js, PostgreSQL, and Tailwind CSS while
                maintaining a strong focus on performance, scalability,
                and user experience.
              </p>

              <p className="text-zinc-300 leading-relaxed text-lg">
                Currently, I work as a Field Service Engineer Intern and
                Service Desk Support professional at Nkgwete IT
                Solutions, supporting users and IT infrastructure at
                Komati Eskom Power Station while continuing to develop
                full-stack software solutions.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="grid gap-6">
            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <FaCode className="text-4xl text-cyan-400" />
                <div>
                  <h4 className="text-xl font-semibold">
                    Software Development
                  </h4>
                  <p className="text-zinc-400">
                    Full-stack development using modern technologies.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 hover:border-purple-500/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <FaLaptopCode className="text-4xl text-purple-400" />
                <div>
                  <h4 className="text-xl font-semibold">
                    Frontend Development
                  </h4>
                  <p className="text-zinc-400">
                    Building responsive and engaging user interfaces.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 hover:border-green-500/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <FaServer className="text-4xl text-green-400" />
                <div>
                  <h4 className="text-xl font-semibold">
                    Backend Systems
                  </h4>
                  <p className="text-zinc-400">
                    APIs, databases, authentication, and cloud-ready solutions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-6 hover:border-orange-500/50 transition-all duration-300">
              <div className="flex items-center gap-4">
                <FaTools className="text-4xl text-orange-400" />
                <div>
                  <h4 className="text-xl font-semibold">
                    IT Support & Infrastructure
                  </h4>
                  <p className="text-zinc-400">
                    Service desk, troubleshooting, networking, and field support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6">
            <h3 className="text-5xl font-bold text-cyan-400">4+</h3>
            <p className="text-zinc-400 mt-2">Years Experience</p>
          </div>

          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6">
            <h3 className="text-5xl font-bold text-purple-400">15+</h3>
            <p className="text-zinc-400 mt-2">Technologies</p>
          </div>

          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6">
            <h3 className="text-5xl font-bold text-green-400">3</h3>
            <p className="text-zinc-400 mt-2">Professional Roles</p>
          </div>

          <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6">
            <h3 className="text-5xl font-bold text-orange-400">∞</h3>
            <p className="text-zinc-400 mt-2">Learning Mindset</p>
          </div>
        </div>
      </div>
    </section>
  );
}