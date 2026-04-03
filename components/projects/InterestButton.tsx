"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { registerInterest } from "@/lib/actions";
import { toast } from "sonner";
import { Check, Heart } from "lucide-react";

interface InterestButtonProps {
  projectId: string;
  projectSlug: string;
  hasInterest: boolean;
}

export default function InterestButton({
  projectId,
  projectSlug,
  hasInterest,
}: InterestButtonProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  if (hasInterest) {
    return (
      <Button disabled className="gap-2 bg-green-600">
        <Check className="h-4 w-4" />
        Interest Registered
      </Button>
    );
  }

  const handleClick = () => {
    if (!session?.user) {
      router.push(`/login?callbackUrl=/projects/${projectSlug}`);
      return;
    }
    setOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    formData.set("projectId", projectId);
    const result = await registerInterest(formData);
    setLoading(false);

    if (result?.error) {
      toast.error(result.error);
    } else {
      toast.success("Interest registered successfully!");
      setOpen(false);
      router.refresh();
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={handleClick}
          className="gap-2 bg-amber-600 hover:bg-amber-700 text-white"
          size="lg"
        >
          <Heart className="h-4 w-4" />
          Register Interest
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Register Your Interest</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="message">Message (optional)</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Tell us about your requirements..."
              className="mt-1"
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full bg-navy-900 hover:bg-navy-800">
            {loading ? "Submitting..." : "Submit Interest"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
