import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import InterestTable from "@/components/dashboard/InterestTable";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const interests = await db.interest.findMany({
    where: { userId: session.user.id },
    include: {
      project: {
        select: { title: true, slug: true, location: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900">
            Welcome, {session.user.name}
          </h1>
          <p className="mt-1 text-gray-600">
            Manage your property interests and profile
          </p>
        </div>
        <Link href="/dashboard/profile">
          <Button variant="outline" className="gap-2">
            <User className="h-4 w-4" />
            Edit Profile
          </Button>
        </Link>
      </div>

      <h2 className="mb-4 text-xl font-semibold text-navy-900">
        My Interests
      </h2>
      <InterestTable interests={interests} />
    </div>
  );
}
