export default function Experience({ id }) {
  const jobs = [
    {
      company: "Nkgwete IT Solutions",
      position: "Field Service Engineer Intern & Service Desk Support",
      dates: "2026 – Present",
      description:
        "Providing onsite IT support services at Komati Eskom Power Station while assisting users through service desk operations.",
      tasks: [
        "Provide first-line and second-line technical support to end users.",
        "Diagnose and resolve hardware, software, printer, and network-related issues.",
        "Install, configure, and maintain desktops, laptops, and peripheral devices.",
        "Support Microsoft 365 applications and user account management.",
        "Log, track, and resolve incidents through service desk procedures.",
        "Conduct preventative maintenance and equipment health checks.",
        "Assist with workstation deployments, upgrades, and replacements.",
        "Ensure compliance with Eskom and organizational IT standards.",
        "Perform troubleshooting for connectivity, email, and system access issues.",
        "Deliver professional customer support while maintaining SLA targets."
      ]
    },
    {
      company: "Naume Tech",
      position: "Software Developer",
      dates: "2025 – Present",
      description:
        "Developing modern web applications and backend services while contributing to full-stack software projects.",
      tasks: [
        "Develop and maintain web applications using React, ASP.NET, and Node.js.",
        "Design and implement RESTful APIs for frontend and backend integration.",
        "Work with SQL and PostgreSQL databases for data storage and management.",
        "Collaborate with development teams using Git and version control workflows.",
        "Implement authentication, authorization, and security best practices.",
        "Debug, test, and optimize application performance.",
        "Participate in code reviews and agile development processes.",
        "Contribute to software deployments and production support.",
        "Assist with data analysis, reporting, and business process automation.",
        "Provide technical solutions to project challenges and client requirements."
      ]
    },
    {
      company: "TEMS 911 EMS",
      position: "IT Support / IT Administration Intern",
      dates: "2024 – 2025",
      description:
        "Provided technical support and assisted in maintaining IT systems and infrastructure.",
      tasks: [
        "Provided first-line support for hardware, software, and connectivity issues.",
        "Assisted with computer setup, configuration, and troubleshooting.",
        "Monitored system performance and reported potential issues.",
        "Maintained user accounts, permissions, and access controls.",
        "Supported shared drives and collaboration platforms.",
        "Helped implement cybersecurity and data protection measures.",
        "Resolved user technical issues and documented solutions.",
        "Assisted with software installations and updates."
      ]
    }
  ];

  return (
    <section
      id={id}
      className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-4xl sm:text-5xl md:text-7xl font-bold mb-6">
          Work Experience
        </h2>

        <p className="text-center text-zinc-400 max-w-2xl mx-auto mb-16">
          My professional journey across IT support, field services,
          service desk operations, and full-stack software development.
        </p>

        <div className="relative border-l border-zinc-700 ml-4">
          {jobs.map((job, index) => (
            <div key={index} className="mb-16 ml-8 relative">
              {/* Timeline Dot */}
              <div className="absolute -left-[43px] top-2 w-5 h-5 rounded-full bg-blue-500 border-4 border-black"></div>

              {/* Card */}
              <div className="bg-zinc-900/60 backdrop-blur-md rounded-2xl p-6 border border-zinc-800 hover:border-blue-500 transition-all duration-300 shadow-lg">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {job.company}
                    </h3>
                    <p className="text-blue-400 font-medium">
                      {job.position}
                    </p>
                  </div>

                  <span className="inline-flex items-center rounded-full bg-blue-500/10 text-blue-400 px-4 py-2 text-sm font-medium">
                    {job.dates}
                  </span>
                </div>

                <p className="text-zinc-400 leading-relaxed mb-6">
                  {job.description}
                </p>

                <ul className="grid md:grid-cols-2 gap-3">
                  {job.tasks.map((task, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-zinc-300"
                    >
                      <span className="text-blue-500 mt-1">✓</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}