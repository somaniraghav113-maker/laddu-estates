import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Interest {
  id: string;
  status: string;
  createdAt: Date;
  project: {
    title: string;
    slug: string;
    location: string;
  };
}

const statusColor: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  contacted: "bg-blue-100 text-blue-800",
  closed: "bg-green-100 text-green-800",
};

export default function InterestTable({ interests }: { interests: Interest[] }) {
  if (interests.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-8 text-center">
        <p className="text-gray-500">
          You haven&apos;t registered interest in any project yet.
        </p>
        <Link href="/projects">
          <Button variant="link" className="mt-2 gap-1 text-amber-600">
            Browse Projects <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50 text-left text-sm font-medium text-gray-500">
              <th className="px-6 py-3">Project</th>
              <th className="px-6 py-3">Location</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {interests.map((interest) => (
              <tr key={interest.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <Link
                    href={`/projects/${interest.project.slug}`}
                    className="font-medium text-navy-900 hover:text-amber-600"
                  >
                    {interest.project.title}
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {interest.project.location}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(interest.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </td>
                <td className="px-6 py-4">
                  <Badge className={`${statusColor[interest.status] || ""} border-0 capitalize`}>
                    {interest.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
