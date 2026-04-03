import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil } from "lucide-react";
import DeleteProjectButton from "@/components/admin/DeleteProjectButton";

export default async function AdminProjectsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await db.user.findUnique({ where: { id: session.user.id } });
  if (!user || user.role !== "admin") redirect("/dashboard");

  const projects = await db.project.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { interests: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900">Manage Projects</h1>
          <p className="mt-1 text-gray-600">
            Add, edit, or remove property listings
          </p>
        </div>
        <Link href="/admin/projects/new">
          <Button className="gap-2 bg-navy-900 hover:bg-navy-800">
            <Plus className="h-4 w-4" />
            Add Project
          </Button>
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50 text-left text-sm font-medium text-gray-500">
                <th className="px-6 py-3">Project</th>
                <th className="px-6 py-3">City</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Interests</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-medium text-navy-900 hover:text-amber-600"
                      >
                        {project.title}
                      </Link>
                      {project.featured && (
                        <Badge className="ml-2 bg-amber-100 text-amber-800 border-0">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-400">{project.slug}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {project.city}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {project.type}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      className={`border-0 ${
                        project.status === "Ready to Move"
                          ? "bg-green-100 text-green-800"
                          : project.status === "Under Construction"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {project.priceLabel}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {project._count.interests}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/projects/${project.id}/edit`}>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Pencil className="h-3 w-3" />
                          Edit
                        </Button>
                      </Link>
                      <DeleteProjectButton
                        projectId={project.id}
                        projectTitle={project.title}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
