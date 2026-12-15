import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaBriefcase,
  FaDownload,
} from "react-icons/fa";

export default function Hero({ id }) {
  return (
    <section
      id={id}
      className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden px-6"
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[180px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[180px]" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Section */}
        <div>
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 mb-8">
            <FaBriefcase />
            Open to Opportunities
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold leading-tight">
            Hi, I'm
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Mpho Maudu
            </span>
          </h1>

          {/* Role Tags */}
          <div className="flex flex-wrap gap-3 mt-8">
            <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              Software Developer
            </span>

            <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400">
              Field Service Engineer
            </span>

            <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400">
              IT Support Professional
            </span>
          </div>

          {/* Introduction */}
          <p className="mt-8 text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl">
            Full Stack Developer and IT Professional passionate about
            building scalable applications, solving technical challenges,
            and delivering impactful digital solutions. Currently serving
            as a Field Service Engineer Intern and Service Desk Support
            professional at Nkgwete IT Solutions while continuously
            growing my expertise in software development and IT
            infrastructure.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <a
              href="mailto:junior.maudu16@gmail.com"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <FaEnvelope />
              Contact Me
            </a>

            <a
              href="https://github.com/MphoJr"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-500 transition-all duration-300 flex items-center gap-2"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/mpho-tshawe-maudu-5a433a241"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500 transition-all duration-300 flex items-center gap-2"
            >
              <FaLinkedin />
              LinkedIn
            </a>

            {/* CV Download Button */}
            <a
              href="/Mpho_Maudu_CV.pdf"
              download
              className="px-8 py-4 rounded-2xl border border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white transition-all duration-300 flex items-center gap-2"
            >
              <FaDownload />
              Download CV
            </a>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-cyan-400">15+</h3>
              <p className="text-zinc-400 text-sm">Technologies</p>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-purple-400">6+</h3>
              <p className="text-zinc-400 text-sm">Projects</p>
            </div>

            <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-green-400">3</h3>
              <p className="text-zinc-400 text-sm">Professional Roles</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Glow Background */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 blur-3xl opacity-30 scale-110" />

            {/* Profile Image */}
            <div className="relative p-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500">
              <img
                src="./images/ProfPic.jpg"
                alt="Mpho Maudu"
                className="w-[320px] h-[320px] md:w-[450px] md:h-[450px] rounded-full object-cover border-4 border-black"
              />
            </div>

            {/* Floating Experience Card */}
            <div className="absolute bottom-8 -left-8 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
              <h4 className="font-bold text-cyan-400">
                Nkgwete IT Solutions
              </h4>
              <p className="text-sm text-zinc-400">
                Field Service Engineer Intern
              </p>
            </div>

            {/* Floating Qualification Card */}
            <div className="absolute top-8 -right-8 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
              <h4 className="font-bold text-purple-400">
                Diploma in IT
              </h4>
              <p className="text-sm text-zinc-400">
                Software Development
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <FaArrowDown className="text-cyan-400 text-2xl" />
      </div>
    </section>
  );
}