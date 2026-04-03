import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { MapPin, IndianRupee } from "lucide-react";

interface ProjectCardProps {
  project: {
    slug: string;
    title: string;
    description: string;
    priceLabel: string;
    location: string;
    type: string;
    status: string;
    images: string;
  };
}

const statusColor: Record<string, string> = {
  "Ready to Move": "bg-green-100 text-green-800",
  "Under Construction": "bg-amber-100 text-amber-800",
  Upcoming: "bg-blue-100 text-blue-800",
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const images = JSON.parse(project.images) as string[];

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={images[0]}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge variant="secondary" className="bg-white/90 text-navy-900 font-medium">
              {project.type}
            </Badge>
            <Badge className={`${statusColor[project.status] || "bg-gray-100 text-gray-800"} border-0`}>
              {project.status}
            </Badge>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-navy-900 group-hover:text-amber-600 transition-colors">
            {project.title}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
            <MapPin className="h-3.5 w-3.5" />
            {project.location}
          </div>
          <p className="mt-2 line-clamp-2 text-sm text-gray-600">
            {project.description}
          </p>
          <div className="mt-3 flex items-center gap-1 text-lg font-bold text-navy-900">
            <IndianRupee className="h-4 w-4" />
            {project.priceLabel.replace("Starting from ", "")}
          </div>
        </div>
      </div>
    </Link>
  );
}
