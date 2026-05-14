import React from "react";
import { ArrowUpRight, Code } from "lucide-react";

const PROJECTS = [
  {
    title: "Legacy System Modernization",
    category: "Business Analysis",
    description: "Led UI/UX transformation of a 25-year-old application, improving usability and defining MVP scope.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Data-Driven Management",
    category: "Data Analysis",
    description: "Designed interactive dashboards and automated Excel models, reducing reporting time by 40%.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Digital Certificates POC",
    category: "Process Optimization",
    description: "Standardized certificate issuance and integrated digital validation for enhanced security.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "SLA Tracking & MIS",
    category: "Process Analysis",
    description: "Developed MIS reports for vendor tracking and implemented process improvements reducing escalations.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
  }
];

export const Projects = () => {
  return (
    <section className="w-full bg-background relative z-20 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Professional Highlights</h2>
          <p className="text-xl text-foreground/60 max-w-2xl">
            A collection of key initiatives and projects I've led to optimize business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className="group glass-panel rounded-2xl overflow-hidden relative transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-64 md:h-80 w-full overflow-hidden bg-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8 relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-sm font-medium tracking-wider text-foreground/50 uppercase mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex gap-3">
                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10">
                      <Code size={18} />
                    </button>
                    <button className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10">
                      <ArrowUpRight size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
