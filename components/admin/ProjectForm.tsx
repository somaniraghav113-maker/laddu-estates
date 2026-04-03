"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createProject, updateProject } from "@/lib/actions";
import { toast } from "sonner";

interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string | null;
  price: number;
  priceLabel: string;
  location: string;
  city: string;
  state: string;
  type: string;
  status: string;
  bedrooms: string | null;
  area: string | null;
  amenities: string;
  images: string;
  featured: boolean;
}

const cities = ["Bhilwara", "Udaipur", "Chittorgarh", "Jaipur", "Jodhpur"];
const types = ["Apartment", "Villa", "Plot", "Commercial"];
const statuses = ["Ready to Move", "Under Construction", "Upcoming"];

export default function ProjectForm({ project }: { project?: Project }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [city, setCity] = useState(project?.city || "");
  const [type, setType] = useState(project?.type || "");
  const [status, setStatus] = useState(project?.status || "");
  const [featured, setFeatured] = useState(project?.featured ? "true" : "false");

  const isEdit = !!project;

  const handleSubmit = async (formData: FormData) => {
    setError("");
    setLoading(true);

    formData.set("city", city);
    formData.set("type", type);
    formData.set("status", status);
    formData.set("featured", featured);
    formData.set("state", "Rajasthan");

    const result = isEdit
      ? await updateProject(project.id, formData)
      : await createProject(formData);

    setLoading(false);

    if (result?.error) {
      setError(result.error);
    } else {
      toast.success(isEdit ? "Project updated!" : "Project created!");
      router.push("/admin/projects");
    }
  };

  return (
    <div className="rounded-xl border bg-white p-6">
      {error && (
        <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      <form action={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              defaultValue={project?.title}
              required
              className="mt-1"
              placeholder="Royal Heritage Residency"
            />
          </div>
          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              name="slug"
              defaultValue={project?.slug}
              required
              className="mt-1"
              placeholder="royal-heritage-residency"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="description">Short Description</Label>
          <Textarea
            id="description"
            name="description"
            defaultValue={project?.description}
            required
            className="mt-1"
            placeholder="Brief description for project cards..."
          />
        </div>

        <div>
          <Label htmlFor="longDescription">Long Description</Label>
          <Textarea
            id="longDescription"
            name="longDescription"
            defaultValue={project?.longDescription || ""}
            className="mt-1 min-h-[120px]"
            placeholder="Detailed description for the project detail page..."
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <Label htmlFor="price">Price (in ₹)</Label>
            <Input
              id="price"
              name="price"
              type="number"
              defaultValue={project?.price}
              required
              className="mt-1"
              placeholder="3500000"
            />
          </div>
          <div>
            <Label htmlFor="priceLabel">Price Label</Label>
            <Input
              id="priceLabel"
              name="priceLabel"
              defaultValue={project?.priceLabel}
              required
              className="mt-1"
              placeholder="Starting from ₹35 Lakhs"
            />
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              defaultValue={project?.location}
              required
              className="mt-1"
              placeholder="Pur Road, Bhilwara"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-4">
          <div>
            <Label>City</Label>
            <Select value={city} onValueChange={setCity}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Type</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {types.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Featured</Label>
            <Select value={featured} onValueChange={setFeatured}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="false">No</SelectItem>
                <SelectItem value="true">Yes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="bedrooms">Bedrooms</Label>
            <Input
              id="bedrooms"
              name="bedrooms"
              defaultValue={project?.bedrooms || ""}
              className="mt-1"
              placeholder="2, 3 BHK"
            />
          </div>
          <div>
            <Label htmlFor="area">Area</Label>
            <Input
              id="area"
              name="area"
              defaultValue={project?.area || ""}
              className="mt-1"
              placeholder="1100 - 1800 sq.ft."
            />
          </div>
        </div>

        <div>
          <Label htmlFor="amenities">Amenities (JSON array)</Label>
          <Textarea
            id="amenities"
            name="amenities"
            defaultValue={project?.amenities || '["Swimming Pool", "Gym", "Parking"]'}
            required
            className="mt-1 font-mono text-sm"
            placeholder='["Swimming Pool", "Gym", "Clubhouse"]'
          />
          <p className="mt-1 text-xs text-gray-400">
            Enter as JSON array, e.g. [&quot;Swimming Pool&quot;, &quot;Gym&quot;]
          </p>
        </div>

        <div>
          <Label htmlFor="images">Image URLs (JSON array)</Label>
          <Textarea
            id="images"
            name="images"
            defaultValue={project?.images || "[]"}
            required
            className="mt-1 font-mono text-sm"
            placeholder='["https://images.unsplash.com/photo-..."]'
          />
          <p className="mt-1 text-xs text-gray-400">
            Enter as JSON array of image URLs
          </p>
        </div>

        <div className="flex gap-3 pt-2">
          <Button
            type="submit"
            disabled={loading}
            className="bg-navy-900 hover:bg-navy-800"
          >
            {loading
              ? isEdit
                ? "Saving..."
                : "Creating..."
              : isEdit
              ? "Save Changes"
              : "Create Project"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/projects")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
