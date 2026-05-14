import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative selection:bg-white/20">
      <ScrollyCanvas />
      <Projects />
      <Education />
      
      {/* Footer */}
      <footer className="w-full py-12 text-center text-foreground/40 text-sm border-t border-white/5 relative z-20 bg-background">
        <p>© {new Date().getFullYear()} Sagar Mhangade. All rights reserved.</p>
      </footer>
    </main>
  );
}
