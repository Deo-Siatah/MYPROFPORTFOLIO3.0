import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

async function assertAdmin(supabase: any, userId: string) {
  const { data, error } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Forbidden");
}

const projectSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().min(1).max(120).regex(/^[a-z0-9-]+$/, "lowercase letters, numbers, and dashes only"),
  title: z.string().trim().min(1).max(200),
  year: z.string().trim().max(20).nullable().optional(),
  description: z.string().max(4000).default(""),
  tech_stack: z.array(z.string().max(120)).default([]),
  features: z.array(z.string().max(1000)).default([]),
  highlights: z.array(z.string().max(1000)).default([]),
  role: z.array(z.string().max(500)).default([]),
  image_url: z.string().trim().max(2000).nullable().optional(),
  project_url: z.string().trim().max(2000).nullable().optional(),
  github_url: z.string().trim().max(2000).nullable().optional(),
  featured: z.boolean().default(false),
  display_order: z.number().int().default(0),
  category: z.enum(["fullstack", "backend", "ai"]).default("fullstack"),
});

export const upsertProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => projectSchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const payload = {
      ...data,
      year: data.year ?? null,
      image_url: data.image_url ?? null,
      project_url: data.project_url ?? null,
      github_url: data.github_url ?? null,
    };
    if (data.id) {
      const { error } = await context.supabase
        .from("projects")
        .update(payload)
        .eq("id", data.id);
      if (error) throw new Error(error.message);
      return { id: data.id };
    }
    const { data: inserted, error } = await context.supabase
      .from("projects")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return { id: inserted.id };
  });

export const deleteProject = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("projects").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const skillSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1).max(80),
  percentage: z.number().int().min(0).max(100),
  year_acquired: z.string().trim().max(20).nullable().optional(),
  category: z.string().trim().max(40).default("Skills"),
  display_order: z.number().int().default(0),
});

export const upsertSkill = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => skillSchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const payload = { ...data, year_acquired: data.year_acquired ?? null };
    if (data.id) {
      const { error } = await context.supabase
        .from("skills")
        .update(payload)
        .eq("id", data.id);
      if (error) throw new Error(error.message);
      return { id: data.id };
    }
    const { data: inserted, error } = await context.supabase
      .from("skills")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return { id: inserted.id };
  });

export const deleteSkill = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("skills").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const checkAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) throw new Error(error.message);
    return { isAdmin: Boolean(data), userId: context.userId };
  });

const siteSettingsSchema = z.object({
  avatar_url: z.string().trim().max(2000).nullable().optional(),
});

export const updateSiteSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => siteSettingsSchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);
    const payload = { avatar_url: data.avatar_url ?? null };
    const { data: existing } = await context.supabase
      .from("site_settings")
      .select("id")
      .eq("singleton", true)
      .maybeSingle();
    if (existing?.id) {
      const { error } = await context.supabase
        .from("site_settings")
        .update(payload)
        .eq("id", existing.id);
      if (error) throw new Error(error.message);
      return { id: existing.id };
    }
    const { data: inserted, error } = await context.supabase
      .from("site_settings")
      .insert({ ...payload, singleton: true })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return { id: inserted.id };
  });