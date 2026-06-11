import { Sidebar } from "@/components/layout/Sidebar";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Languages } from "@/components/sections/Languages";
import { Skills } from "@/components/sections/Skills";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_1fr_220px] lg:gap-16">
          <div className="lg:sticky lg:top-8 lg:self-start">
            <Sidebar />
          </div>

          <main className="flex min-w-0 flex-col gap-12">
            <About />
            <Experience />
            <Education />

            <div className="flex flex-col gap-10 lg:hidden">
              <Skills />
              <Languages />
            </div>
          </main>

          <aside className="hidden flex-col gap-10 lg:sticky lg:top-8 lg:flex lg:self-start">
            <Skills />
            <Languages />
          </aside>
        </div>
      </div>
    </div>
  );
}
