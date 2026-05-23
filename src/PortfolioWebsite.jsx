import React from 'react';

export default function PortfolioWebsite() {
  const skills = [
    "Python","Power BI","Data Analysis","Dashboard Design","Machine Learning","SQL","Flask","HTML/CSS",
  ];

  const projects = [
    {
      title: "AI-Driven Pollution Source Identification",
      desc: "A smart analytics project focused on pollution monitoring, forecasting, and policy dashboard insights for Delhi NCR.",
      tech: "Python, Power BI, Machine Learning, Flask",
    },
    {
      title: "Data Analysis & Visualization Dashboard",
      desc: "Built interactive dashboards for business insights using Python, Excel, and Power BI with clear visual storytelling.",
      tech: "Python, Pandas, Power BI, Excel",
    },
    {
      title: "Email Reminder Automation System",
      desc: "Full-stack deployment project with automated SMTP reminders and clean front-end integration.",
      tech: "Python, Flask, HTML, CSS, Vercel",
    },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const experience = [
    {
      title: "Data Analyst Intern",
      company: "Coplur",
      duration: "Jun 2024 - Present",
      desc: "python and Data Analytics and data enginerring basics",
    },
    // Add more
  ];

  const education = [
    {
      degree: "B.Tech Computer Science",
      school: "SKIT Jaipur",
      year: "2023-2027",
    },
    // Add more
  ];

  return (
    <div className="min-h-screen text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-slate-950/95 backdrop-blur-md z-50 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold">VISHAL SUMAN</div>
            <div className="hidden md:flex gap-6">
              <button onClick={() => scrollToSection('hero')} className="hover:text-sky-400 transition-colors">Home</button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-sky-400 transition-colors">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-sky-400 transition-colors">Projects</button>
              <button onClick={() => scrollToSection('resume')} className="hover:text-sky-400 transition-colors">Resume</button>
            </div>
          </div>
        </div>
      </nav>

      <section id="hero" className="relative overflow-hidden border-b border-white/10 pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 via-blue-500/10 to-purple-500/20" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h1 className="text-5xl font-bold">Hi, I'm Vishal Suman</h1>
          <p className="mt-4 text-slate-300">Data Analyst • Power BI • Python Developer</p>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">Skills</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          {skills.map(s => <span key={s} className="bg-sky-500/20 px-3 py-1 rounded">{s}</span>)}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {projects.map(p => (
            <div key={p.title} className="bg-white/5 p-6 rounded-lg hover:bg-white/10 transition">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <p className="text-sm text-slate-300 mt-2">{p.desc}</p>
              <p className="text-sky-300 mt-3 text-sm font-medium">{p.tech}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="resume" className="mx-auto max-w-6xl px-6 py-16 border-t border-white/10">
       
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-8">Experience</h3>
            {experience.map((exp, i) => (
              <div key={i} className="mb-8 pb-8 border-b border-white/10 last:border-b-0">
                <h4 className="font-semibold text-xl">{exp.title}</h4>
                <p className="text-slate-400 text-lg mb-2">{exp.company} | <span className="text-white">{exp.duration}</span></p>
                <p className="text-slate-300">{exp.desc}</p>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-8">Education</h3>
            {education.map((edu, i) => (
              <div key={i} className="mb-8">
                <h4 className="font-semibold text-xl">{edu.degree}</h4>
                <p className="text-slate-400 text-lg">{edu.school} | <span className="text-white">{edu.year}</span></p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center">
          <a 
            href="/resume.pdf" 
            download 
            className="inline-block bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white px-10 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            📄 Download Resume (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}

