
import { categories, projects } from "@/data/projects";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// Generate static params for all categories
export async function generateStaticParams() {
    return categories.map((category) => ({
        category: category,
    }));
}

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ category: string }>;
}) {
    const resolvedParams = await params;
    const category = decodeURIComponent(resolvedParams.category);

    // Validate category
    if (!(categories as readonly string[]).includes(category)) {
        // Allow for now, or handle 404
        // In a real app we might redirect or return early, 
        // but the next check handles the empty case or invalid category effectively for display.
    }

    const categoryProjects = projects.filter((p) => p.category === category);

    if (categoryProjects.length === 0 && !(categories as readonly string[]).includes(category)) {
        notFound();
    }

    return (
        <div className="w-full min-h-screen px-6 pt-12 pb-24 max-w-[1800px] mx-auto">
            <div className="mb-24">
                <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-black transition-colors mb-12 group">
                    <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-2 transition-transform" /> Back to Overview
                </Link>
                <h1 className="text-[15vw] leading-[0.8] font-black tracking-tighter uppercase text-black break-all">
                    {category}
                </h1>
                <div className="w-full h-px bg-black mt-8"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-6 gap-y-16">
                {categoryProjects.map((project) => (
                    <Link key={project.id} href={`/projects/${project.id}`} className="group block">
                        <div className="aspect-[3/4] bg-neutral-100 overflow-hidden mb-4 relative">
                            {/* Placeholder */}
                            <div className="w-full h-full flex items-center justify-center bg-neutral-100 group-hover:bg-neutral-50 transition-all duration-500 group-hover:scale-105">
                                <span className="text-[120px] font-black text-neutral-200 group-hover:text-neutral-900 transition-colors duration-500 uppercase tracking-tighter rotate-90 select-none">
                                    {project.title.slice(0, 1)}
                                </span>
                            </div>
                        </div>
                        <div className="flex justify-between items-start border-t border-neutral-200 pt-3 group-hover:border-black transition-colors">
                            <div>
                                <h4 className="text-2xl font-bold uppercase tracking-tighter">
                                    {project.title}
                                </h4>
                                <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider mt-2">
                                    {project.category}
                                </p>
                            </div>
                            <span className="text-xs font-bold text-neutral-300 group-hover:text-black pt-1">
                                {project.year}
                            </span>
                        </div>
                    </Link>
                ))}
                {categoryProjects.length === 0 && (
                    <div className="col-span-full py-24 text-center">
                        <p className="text-xl font-bold uppercase tracking-wider text-neutral-400">No projects found in this category.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
