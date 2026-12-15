export default function Experience({ id }) {
  const jobs = [
    {
      company: "Nkgwete IT Solutions",
      role: "Field Service Engineer Intern & Service Desk Support",
      period: "2026 - Present",
      color: "from-blue-500 to-cyan-500",
      responsibilities: [
        "Provide onsite IT support at Komati Eskom Power Station.",
        "Troubleshoot hardware, software, printer and network issues.",
        "Manage incidents and requests through Service Desk procedures.",
        "Install, configure and maintain end-user devices.",
        "Support Microsoft 365 applications and user accounts.",
        "Ensure systems comply with IT security and operational standards.",
      ],
    },
    {
      company: "Naume Tech",
      role: "Software Developer",
      period: "2025 - Present",
      color: "from-purple-500 to-pink-500",
      responsibilities: [
        "Develop web applications using React, ASP.NET and Node.js.",
        "Create and maintain APIs and database integrations.",
        "Collaborate using Git and Agile workflows.",
        "Optimize application performance and scalability.",
        "Participate in code reviews and testing processes.",
        "Implement secure authentication and authorization systems.",
      ],
    },
    {
      company: "TEMS 911 EMS",
      role: "IT Support Intern",
      period: "2024 - 2025",
      color: "from-green-500 to-emerald-500",
      responsibilities: [
        "Provided first-line technical support.",
        "Maintained user accounts and permissions.",
        "Resolved hardware and software issues.",
        "Supported collaboration and shared-drive platforms.",
        "Assisted with cybersecurity compliance initiatives.",
        "Configured and deployed computer systems.",
      ],
    },
  ];

  return (
    <section
      id={id}
      className="relative py-24 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm uppercase tracking-widest">
            Career Journey
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-bold">
            Professional
            <span className="block text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text">
              Experience
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-zinc-400 text-lg">
            Building expertise across IT support, service desk operations,
            field engineering, and software development.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 hidden lg:block" />

          {jobs.map((job, index) => (
            <div
              key={index}
              className={`relative flex items-center mb-24 ${
                index % 2 === 0
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              } flex-col`}
            >
              {/* Dot */}
              <div
                className={`hidden lg:flex absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r ${job.color} border-4 border-black`}
              />

              {/* Card */}
              <div className="lg:w-[45%] w-full">
                <div className="group p-8 rounded-3xl bg-zinc-900/50 backdrop-blur-xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:-translate-y-2">
                  
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-sm mb-5 bg-gradient-to-r ${job.color}`}
                  >
                    {job.period}
                  </span>

                  <h3 className="text-3xl font-bold mb-2">
                    {job.company}
                  </h3>

                  <p className="text-cyan-400 mb-6 text-lg font-medium">
                    {job.role}
                  </p>

                  <ul className="space-y-3">
                    {job.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-zinc-300"
                      >
                        <span className="text-cyan-400">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-3 mt-8 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-white/5 text-sm">
                      IT Support
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-sm">
                      Service Desk
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-sm">
                      Troubleshooting
                    </span>
                  </div>
                </div>
              </div>

              {/* Spacer */}
              <div className="lg:w-[10%]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}