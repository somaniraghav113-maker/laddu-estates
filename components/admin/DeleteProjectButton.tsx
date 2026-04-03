"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { deleteProject } from "@/lib/actions";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

export default function DeleteProjectButton({
  projectId,
  projectTitle,
}: {
  projectId: string;
  projectTitle: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${projectTitle}"? This will also remove all associated interests.`)) {
      return;
    }

    setLoading(true);
    const result = await deleteProject(projectId);
    setLoading(false);

    if (result?.error) {
      toast.error(result.error);
    } else {
      toast.success("Project deleted");
      router.refresh();
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleDelete}
      disabled={loading}
      className="gap-1 text-red-600 hover:bg-red-50 hover:text-red-700"
    >
      <Trash2 className="h-3 w-3" />
      {loading ? "..." : "Delete"}
    </Button>
  );
}
