import { db } from "@/lib/db";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectFilters from "@/components/projects/ProjectFilters";
import { Suspense } from "react";

interface Props {
  searchParams: { [key: string]: string | undefined };
}

export default async function ProjectsPage({ searchParams }: Props) {
  const { city, type, status, price, query } = searchParams;

  const where: Record<string, unknown> = {};
  if (city) where.city = city;
  if (type) where.type = type;
  if (status) where.status = status;
  if (price) {
    const [min, max] = price.split("-").map(Number);
    where.price = { gte: min, lte: max };
  }
  if (query) {
    where.OR = [
      { title: { contains: query } },
      { description: { contains: query } },
      { location: { contains: query } },
    ];
  }

  const projects = await db.project.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy-900">All Projects</h1>
        <p className="mt-1 text-gray-600">
          Browse through our curated collection of premium properties
        </p>
      </div>

      <Suspense fallback={null}>
        <ProjectFilters />
      </Suspense>

      <div className="mt-8">
        {projects.length === 0 ? (
          <div className="rounded-xl border bg-white p-12 text-center">
            <p className="text-lg text-gray-500">
              No projects found matching your criteria.
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Try adjusting your filters or search terms.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-gray-500">
              Showing {projects.length} project{projects.length !== 1 ? "s" : ""}
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
