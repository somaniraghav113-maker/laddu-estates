import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/projects/ProjectGallery";
import InterestButton from "@/components/projects/InterestButton";
import ProjectCard from "@/components/projects/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { MapPin, Home, Maximize, Building2, CalendarDays } from "lucide-react";

interface Props {
  params: { slug: string };
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = await db.project.findUnique({
    where: { slug: params.slug },
  });

  if (!project) notFound();

  const session = await auth();
  let hasInterest = false;
  if (session?.user?.id) {
    const interest = await db.interest.findUnique({
      where: {
        userId_projectId: {
          userId: session.user.id,
          projectId: project.id,
        },
      },
    });
    hasInterest = !!interest;
  }

  const images = JSON.parse(project.images) as string[];
  const amenities = JSON.parse(project.amenities) as string[];

  const related = await db.project.findMany({
    where: {
      OR: [{ city: project.city }, { type: project.type }],
      NOT: { id: project.id },
    },
    take: 3,
  });

  const statusColor: Record<string, string> = {
    "Ready to Move": "bg-green-100 text-green-800",
    "Under Construction": "bg-amber-100 text-amber-800",
    Upcoming: "bg-blue-100 text-blue-800",
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-5">
        {/* Gallery */}
        <div className="lg:col-span-3">
          <ProjectGallery images={images} />
        </div>

        {/* Info sidebar */}
        <div className="space-y-6 lg:col-span-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="text-sm">
                {project.type}
              </Badge>
              <Badge className={`${statusColor[project.status] || ""} border-0`}>
                {project.status}
              </Badge>
            </div>
            <h1 className="mt-3 text-3xl font-bold text-navy-900">
              {project.title}
            </h1>
            <div className="mt-2 flex items-center gap-1 text-gray-500">
              <MapPin className="h-4 w-4" />
              {project.location}
            </div>
            <p className="mt-4 text-2xl font-bold text-amber-600">
              {project.priceLabel}
            </p>
          </div>

          {/* Key details */}
          <div className="grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
            <div className="flex items-center gap-3">
              <Building2 className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Type</p>
                <p className="text-sm font-medium">{project.type}</p>
              </div>
            </div>
            {project.bedrooms && (
              <div className="flex items-center gap-3">
                <Home className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Bedrooms</p>
                  <p className="text-sm font-medium">{project.bedrooms}</p>
                </div>
              </div>
            )}
            {project.area && (
              <div className="flex items-center gap-3">
                <Maximize className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Area</p>
                  <p className="text-sm font-medium">{project.area}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-3">
              <CalendarDays className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Status</p>
                <p className="text-sm font-medium">{project.status}</p>
              </div>
            </div>
          </div>

          <InterestButton
            projectId={project.id}
            projectSlug={project.slug}
            hasInterest={hasInterest}
          />
        </div>
      </div>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold text-navy-900">About This Project</h2>
        <p className="mt-3 leading-relaxed text-gray-600">
          {project.longDescription || project.description}
        </p>
      </div>

      {/* Amenities */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-navy-900">Amenities</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {amenities.map((amenity) => (
            <span
              key={amenity}
              className="rounded-full bg-navy-50 px-4 py-1.5 text-sm font-medium text-navy-900"
            >
              {amenity}
            </span>
          ))}
        </div>
      </div>

      {/* Related projects */}
      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-6 text-xl font-semibold text-navy-900">
            Similar Projects
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
