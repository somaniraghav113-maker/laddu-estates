import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect, notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Props {
  params: { id: string };
}

export default async function EditProjectPage({ params }: Props) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await db.user.findUnique({ where: { id: session.user.id } });
  if (!user || user.role !== "admin") redirect("/dashboard");

  const project = await db.project.findUnique({ where: { id: params.id } });
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/admin/projects"
        className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>
      <h1 className="mb-6 text-3xl font-bold text-navy-900">
        Edit: {project.title}
      </h1>
      <ProjectForm project={project} />
    </div>
  );
}
