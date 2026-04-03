"use server";

import { db } from "@/lib/db";
import { auth, signIn } from "@/lib/auth";
import { hash } from "bcryptjs";
import { revalidatePath } from "next/cache";
import {
  registerSchema,
  profileSchema,
  interestSchema,
  projectSchema,
} from "./validations";
import { AuthError } from "next-auth";

export async function registerUser(formData: FormData) {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || undefined,
    password: formData.get("password") as string,
    confirmPassword: formData.get("confirmPassword") as string,
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const existing = await db.user.findUnique({
    where: { email: parsed.data.email },
  });
  if (existing) {
    return { error: "An account with this email already exists" };
  }

  const hashedPassword = await hash(parsed.data.password, 10);

  await db.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      password: hashedPassword,
    },
  });

  try {
    await signIn("credentials", {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    });
  } catch {
    // Sign in after registration may throw redirect - that's okay
  }

  return { success: true };
}

export async function loginUser(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const callbackUrl = (formData.get("callbackUrl") as string) || "/";

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl,
    });
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Invalid email or password" };
    }
    throw error;
  }
}

export async function registerInterest(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  const raw = {
    projectId: formData.get("projectId") as string,
    message: (formData.get("message") as string) || undefined,
  };

  const parsed = interestSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const existing = await db.interest.findUnique({
    where: {
      userId_projectId: {
        userId: session.user.id,
        projectId: parsed.data.projectId,
      },
    },
  });

  if (existing) {
    return { error: "You have already registered interest in this project" };
  }

  await db.interest.create({
    data: {
      userId: session.user.id,
      projectId: parsed.data.projectId,
      message: parsed.data.message || null,
    },
  });

  revalidatePath(`/projects`);
  return { success: true };
}

export async function updateProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "You must be logged in" };
  }

  const raw = {
    name: formData.get("name") as string,
    phone: (formData.get("phone") as string) || undefined,
  };

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  await db.user.update({
    where: { id: session.user.id },
    data: {
      name: parsed.data.name,
      phone: parsed.data.phone || null,
    },
  });

  revalidatePath("/dashboard/profile");
  return { success: true };
}

async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const user = await db.user.findUnique({ where: { id: session.user.id } });
  if (!user || user.role !== "admin") return null;
  return user;
}

export async function createProject(formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { error: "Unauthorized" };

  const raw = {
    title: formData.get("title") as string,
    slug: formData.get("slug") as string,
    description: formData.get("description") as string,
    longDescription: (formData.get("longDescription") as string) || undefined,
    price: formData.get("price") as string,
    priceLabel: formData.get("priceLabel") as string,
    location: formData.get("location") as string,
    city: formData.get("city") as string,
    state: formData.get("state") as string,
    type: formData.get("type") as string,
    status: formData.get("status") as string,
    bedrooms: (formData.get("bedrooms") as string) || undefined,
    area: (formData.get("area") as string) || undefined,
    amenities: formData.get("amenities") as string,
    images: formData.get("images") as string,
    featured: formData.get("featured") as string,
  };

  const parsed = projectSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const existing = await db.project.findUnique({
    where: { slug: parsed.data.slug },
  });
  if (existing) {
    return { error: "A project with this slug already exists" };
  }

  await db.project.create({
    data: {
      ...parsed.data,
      longDescription: parsed.data.longDescription || null,
      bedrooms: parsed.data.bedrooms || null,
      area: parsed.data.area || null,
    },
  });

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function updateProject(projectId: string, formData: FormData) {
  const admin = await requireAdmin();
  if (!admin) return { error: "Unauthorized" };

  const raw = {
    title: formData.get("title") as string,
    slug: formData.get("slug") as string,
    description: formData.get("description") as string,
    longDescription: (formData.get("longDescription") as string) || undefined,
    price: formData.get("price") as string,
    priceLabel: formData.get("priceLabel") as string,
    location: formData.get("location") as string,
    city: formData.get("city") as string,
    state: formData.get("state") as string,
    type: formData.get("type") as string,
    status: formData.get("status") as string,
    bedrooms: (formData.get("bedrooms") as string) || undefined,
    area: (formData.get("area") as string) || undefined,
    amenities: formData.get("amenities") as string,
    images: formData.get("images") as string,
    featured: formData.get("featured") as string,
  };

  const parsed = projectSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const slugConflict = await db.project.findFirst({
    where: { slug: parsed.data.slug, NOT: { id: projectId } },
  });
  if (slugConflict) {
    return { error: "A project with this slug already exists" };
  }

  await db.project.update({
    where: { id: projectId },
    data: {
      ...parsed.data,
      longDescription: parsed.data.longDescription || null,
      bedrooms: parsed.data.bedrooms || null,
      area: parsed.data.area || null,
    },
  });

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return { success: true };
}

export async function deleteProject(projectId: string) {
  const admin = await requireAdmin();
  if (!admin) return { error: "Unauthorized" };

  await db.interest.deleteMany({ where: { projectId } });
  await db.project.delete({ where: { id: projectId } });

  revalidatePath("/projects");
  revalidatePath("/admin/projects");
  return { success: true };
}
