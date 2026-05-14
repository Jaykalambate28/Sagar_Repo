import React from "react";
import { GraduationCap, Award } from "lucide-react";

export const Education = () => {
  return (
    <section className="w-full bg-background relative z-20 pb-32 pt-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Education */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 rounded-full bg-white/5 border border-white/10">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Education</h2>
            </div>
            
            <div className="glass-panel p-8 rounded-2xl relative transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] border border-white/10 bg-white/[0.02]">
              <h3 className="text-2xl font-bold mb-2">Bachelor of Accounting and Finance (BAF)</h3>
              <p className="text-lg text-foreground/80 mb-6">University of Mumbai — D.T.S.S. College</p>
              <div className="inline-block px-4 py-2 rounded-full bg-white/5 text-sm font-medium tracking-wide text-foreground/60 border border-white/10">
                Graduated: April 2014
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 rounded-full bg-white/5 border border-white/10">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">Certifications</h2>
            </div>
            
            <div className="flex flex-col gap-6">
              <div className="glass-panel p-6 rounded-2xl relative transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] border border-white/10 bg-white/[0.02] flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-blue-400 shrink-0 shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                <h3 className="text-xl font-medium">Agile Business Analyst – <span className="text-foreground/60">Trainsmart Academy</span></h3>
              </div>
              
              <div className="glass-panel p-6 rounded-2xl relative transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.05)] border border-white/10 bg-white/[0.02] flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />
                <h3 className="text-xl font-medium">Agile with Atlassian Jira – <span className="text-foreground/60">Coursera</span></h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
