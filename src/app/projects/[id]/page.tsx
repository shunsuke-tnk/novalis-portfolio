import { projects } from "@/data/projects";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, ArrowRight } from "lucide-react";

export async function generateStaticParams() {
    return projects.map((project) => ({
        id: project.id,
    }));
}

export default async function ProjectPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const resolvedParams = await params;
    const project = projects.find((p) => p.id === resolvedParams.id);

    if (!project) {
        notFound();
    }

    // Find next project for navigation
    const currentIndex = projects.findIndex(p => p.id === project.id);
    const nextProject = projects[(currentIndex + 1) % projects.length];
    const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

    return (
        <div className="w-full min-h-screen flex flex-col">
            {/* Header / Title Section */}
            <div className="border-b border-black grid grid-cols-12 min-h-[40vh]">
                <div className="col-span-12 lg:col-span-9 border-r border-black p-6 md:p-12 flex flex-col justify-between">
                    <div>
                        <Link
                            href={`/`}
                            className="inline-flex items-center text-xs font-bold uppercase tracking-widest hover:text-red-600 transition-colors mb-8"
                        >
                            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Index
                        </Link>
                    </div>

                    <h1 className="text-[12vw] leading-[0.8] font-black tracking-tighter uppercase text-black -ml-1 md:-ml-2 text-balance break-words">
                        {project.title}
                    </h1>
                </div>

                {/* Meta Data Sidebar */}
                <div className="col-span-12 lg:col-span-3 bg-neutral-100 p-6 md:p-8 flex flex-col justify-end">
                    <div className="space-y-8">
                        <div>
                            <span className="block text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">Category</span>
                            <span className="text-xl font-bold uppercase tracking-tighter">{project.category}</span>
                        </div>
                        <div>
                            <span className="block text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">Year</span>
                            <span className="text-xl font-bold uppercase tracking-tighter">{project.year}</span>
                        </div>
                        {project.type === 'website' && (
                            <div>
                                <span className="block text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">Link</span>
                                <a
                                    href={project.mediaSrc}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center text-sm font-bold uppercase tracking-widest text-red-600 hover:text-red-700 transition-colors"
                                >
                                    Visit Site <ExternalLink className="ml-2 w-4 h-4" />
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Visual */}
            <div className="w-full aspect-video md:aspect-[21/9] bg-neutral-50 border-b border-black flex items-center justify-center overflow-hidden relative group">
                <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                {/* Visual Representation */}
                {project.type === 'image' ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center relative z-10">
                        <span className="text-[20vw] font-black text-neutral-200 uppercase tracking-tighter leading-none select-none opacity-50 mix-blend-multiply">
                            {project.title.slice(0, 2)}
                        </span>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-2 border border-black text-xs font-bold uppercase tracking-widest">
                            Image Placeholder: {project.mediaSrc}
                        </div>
                    </div>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center bg-neutral-900 text-white relative z-10">
                        <div className="text-[10vw] font-black uppercase tracking-tighter opacity-20">
                            WEB
                        </div>
                        <a
                            href={project.mediaSrc}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-4 bg-red-600 text-white font-bold uppercase tracking-widest hover:bg-red-700 transition-colors border border-transparent hover:border-white"
                        >
                            Launch Project
                        </a>
                    </div>
                )}
            </div>

            {/* Description & Navigation */}
            <div className="grid grid-cols-12 flex-grow">
                {/* Description */}
                <div className="col-span-12 lg:col-span-6 p-6 md:p-12 lg:border-r border-black">
                    <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-red-600">Project Description</h3>
                    <p className="text-xl md:text-3xl font-medium leading-tight tracking-tight text-neutral-900 text-balance">
                        {project.description || "Experimental project exploring the boundaries of generative AI and traditional design systems."}
                    </p>
                </div>

                {/* Navigation Links */}
                <div className="col-span-12 lg:col-span-6 grid grid-cols-2">
                    <Link href={`/projects/${prevProject.id}`} className="col-span-1 border-t lg:border-t-0 border-r border-black p-8 flex flex-col justify-between hover:bg-black hover:text-white transition-colors group">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-500">Previous</span>
                        <div>
                            <span className="block text-lg font-bold uppercase tracking-tighter leading-none mb-1 group-hover:translate-x-2 transition-transform">{prevProject.title}</span>
                            <ArrowLeft className="w-6 h-6" />
                        </div>
                    </Link>
                    <Link href={`/projects/${nextProject.id}`} className="col-span-1 border-t lg:border-t-0 p-8 flex flex-col justify-between hover:bg-black hover:text-white transition-colors group">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 group-hover:text-neutral-500 text-right">Next</span>
                        <div className="text-right">
                            <span className="block text-lg font-bold uppercase tracking-tighter leading-none mb-1 group-hover:-translate-x-2 transition-transform">{nextProject.title}</span>
                            <ArrowRight className="w-6 h-6 ml-auto" />
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    );
}
