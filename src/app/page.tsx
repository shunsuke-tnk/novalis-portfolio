import Link from "next/link";
import { projects, categories } from "@/data/projects";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section - Asymmetric Swiss Layout */}
      <section className="min-h-[90vh] flex flex-col border-b border-black">
        <div className="flex-grow grid grid-cols-12">
          {/* Main Headline Area */}
          <div className="col-span-12 lg:col-span-9 border-r border-black p-6 md:p-12 flex flex-col justify-between">
            <div className="text-xs font-bold uppercase tracking-widest mb-12">
              Portfolio 2024—2025
            </div>

            <h1 className="text-mega font-black tracking-tighter uppercase leading-[0.85] -ml-1 md:-ml-2 text-balance">
              AI<br />
              Creative<br />
              <span className="text-red-600 block">Works</span>
            </h1>
          </div>

          {/* Right Column - Info & Context */}
          <div className="hidden lg:flex col-span-3 flex-col">
            <div className="flex-1 p-8 border-b border-black flex items-end">
              <p className="text-sm font-medium leading-tight max-w-[200px]">
                A curated archive of automated creativity. Exploring the intersection of artificial intelligence and Swiss design principles.
              </p>
            </div>
            <div className="flex-1 bg-black text-white p-8 flex flex-col justify-center items-center text-center">
              <div className="w-24 h-24 border border-white rounded-full flex items-center justify-center animate-spin-slow mb-4">
                <ArrowDown className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest">Scroll to Explore</span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee / Category List */}
      <section className="border-b border-black overflow-hidden bg-red-600 text-white">
        <div className="py-4 md:py-6 flex whitespace-nowrap overflow-hidden">
          <div className="animate-marquee flex gap-12 text-4xl md:text-6xl font-black uppercase tracking-tight px-4">
            {categories.map(cat => <span key={cat}>{cat} •</span>)}
            {categories.map(cat => <span key={`${cat}-2`}>{cat} •</span>)}
            {categories.map(cat => <span key={`${cat}-3`}>{cat} •</span>)}
          </div>
        </div>
      </section>

      {/* Selected Works - Strict Grid */}
      <section>
        <div className="border-b border-black p-4 md:p-6 flex justify-between items-end bg-neutral-100">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Selected Projects</h2>
          <div className="text-right">
            <span className="block text-xs font-bold uppercase tracking-widest mb-1">Index</span>
            <span className="text-xl font-black">01 — {projects.length.toString().padStart(2, '0')}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={`
                group block border-b border-black relative overflow-hidden h-full min-h-[400px] lg:min-h-[500px] flex flex-col
                ${(index + 1) % 3 !== 0 ? 'lg:border-r' : ''} /* Right border for cols 1 & 2 */
              `}
            >
              {/* Project Image Area */}
              <div className="flex-grow bg-neutral-50 relative overflow-hidden p-8 flex items-center justify-center">
                <div className="absolute top-4 left-4 z-10 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Project
                </div>

                {/* Dynamic Placeholder Art */}
                <div className="relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105">
                  <span className="text-[120px] md:text-[180px] font-black text-neutral-200 group-hover:text-red-600 transition-colors duration-500 uppercase tracking-tighter leading-none select-none mix-blend-multiply opacity-20 group-hover:opacity-100">
                    {project.category.slice(0, 1)}
                  </span>
                  <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/5 transition-colors duration-300" />
                </div>
              </div>

              {/* Project Info Block */}
              <div className="bg-white p-4 md:p-6 border-t border-black transition-colors duration-300 group-hover:bg-black group-hover:text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tighter leading-none mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-60">
                      {project.category}
                    </p>
                  </div>
                  <ArrowRight className="w-6 h-6 -rotate-45 group-hover:rotate-0 transition-transform duration-300 text-red-600" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
