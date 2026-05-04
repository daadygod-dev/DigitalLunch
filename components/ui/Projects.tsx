"use client";
import Image from "next/image";
import { ExternalLink, GitBranch } from "lucide-react";
import { Button } from "./button";

const projects = [
  {
    title: "S2B (Hospitality SaaS)",
    description: "A high-performance web platform built with modern UI principles.",
    image: "/s2b.png", // Replace with your screenshot path
    link: "https://s2b-kappa.vercel.app",
    tags: ["Next.js", "Tailwind", "Vercel"],
  },
  {
    title: "AI Tools Directory",
    description: "A curated space for advanced AI workflows and productivity tools.",
    image: "/aitoolshq.png", 
    link: "https://aitoolshq.space",
    tags: ["AI", "SaaS", "React"],
  },
  {
    title: "Uno Convert",
    description: "Universal office converter utility for seamless document management.",
    image: "/uno-convert.png",
    link: "https://www.unoconvert.site",
    tags: ["Utility", "Python", "Tooling"],
  },
  {
    title: "Kizere Fruits",
    description: "An E-commerce platform for fresh fruits, built with Next.js and Tailwind CSS.",
    image: "/kizerefruit.png",
    link: "https://kizere-fruit.vercel.app",
    tags: ["E-commerce", "Products", "AI"],
  }
];

export default function Projects() {
  return (
    <section id="work" className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Featured Work
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Explore our latest projects that combine cutting-edge technology with 
            impactful design.
          </p>
        </div>

        {/* Massive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 px-6 mx-6">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Massive Screenshot Area */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors" />
              </div>

              {/* Content Area */}
              <div className="flex flex-1 flex-col p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-slate-900">{project.title}</h3>
                  <div className="flex gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <p className="text-slate-600 leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex gap-4 pt-4">
                  <Button 
                    variant="secondary" 
                    className="flex-1w-full sm:w-auto px-8 h-12 text-base cursor-pointer bg-linear-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
                    onClick={() => window.open(project.link, "_blank")}
                  >
                    <ExternalLink className="mr-2 h-4 w-4" /> View Live
                  </Button>
                  <Button 
                    variant="outline" 
                    className="aspect-square p-0 w-12 h-12 rounded-xl border-slate-200"
                  >
                    <GitBranch className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
