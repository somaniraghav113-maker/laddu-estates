import { db } from "@/lib/db";
import ProjectCard from "@/components/projects/ProjectCard";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default async function FeaturedProjects() {
  const projects = await db.project.findMany({
    where: { featured: true },
    take: 4,
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-navy-900">Featured Projects</h2>
            <p className="mt-2 text-gray-600">
              Handpicked premium properties for discerning buyers
            </p>
          </div>
          <Link href="/projects">
            <Button variant="ghost" className="gap-2 text-amber-600 hover:text-amber-700">
              View All
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
