import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, LogOut, ImagePlus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { projectsQuery, skillsQuery, siteSettingsQuery } from "@/lib/queries";
import { checkAdmin, upsertProject, deleteProject, upsertSkill, deleteSkill, updateSiteSettings } from "@/lib/admin.functions";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const check = useServerFn(checkAdmin);
  const { data: adminCheck, isPending } = useQuery({
    queryKey: ["admin-check"],
    queryFn: () => check(),
  });

  useEffect(() => {
    if (!isPending && adminCheck && !adminCheck.isAdmin) {
      toast.error("Not authorized");
      supabase.auth.signOut().then(() => navigate({ to: "/", replace: true }));
    }
  }, [adminCheck, isPending, navigate]);

  const [tab, setTab] = useState<"projects" | "skills" | "profile">("projects");

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/", replace: true });
  }

  if (isPending || !adminCheck?.isAdmin) {
    return (
      <div className="min-h-screen bg-void text-snow flex items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-fog" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void text-snow">
      <header className="border-hairline border-x-0 border-t-0 bg-void">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="text-[18px] tracking-[-0.026em]">
              Admin<span className="text-signal-blue">.</span>
            </h1>
            <nav className="flex gap-2">
              {(["projects", "skills", "profile"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`text-[13px] rounded-[10px] px-3 py-1.5 transition-colors ${
                    tab === t ? "bg-white/[0.05] text-snow" : "text-fog hover:text-snow"
                  }`}
                >
                  {t === "projects" ? "Projects" : t === "skills" ? "Skills" : "Profile"}
                </button>
              ))}
            </nav>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-[10px] border-hairline bg-white/[0.03] px-3 py-1.5 text-[12px] text-fog hover:text-snow hover:bg-white/[0.06] transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-6 md:px-10 lg:px-12 py-10">
        {tab === "projects" ? <ProjectsAdmin /> : tab === "skills" ? <SkillsAdmin /> : <ProfileAdmin />}
      </main>
    </div>
  );
}

function ProjectsAdmin() {
  const qc = useQueryClient();
  const { data: projects } = useSuspenseQuery(projectsQuery);
  const [editing, setEditing] = useState<any | null>(null);
  const upsert = useServerFn(upsertProject);
  const del = useServerFn(deleteProject);

  const remove = useMutation({
    mutationFn: (id: string) => del({ data: { id } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Deleted");
    },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Manage</p>
          <h2 className="mt-2 text-[32px] tracking-[-0.02em]">Projects</h2>
        </div>
        <button
          onClick={() => setEditing({})}
          className="inline-flex items-center gap-2 rounded-[10px] bg-bone px-4 py-2 text-[13px] text-ink hover:bg-snow"
        >
          <Plus className="h-3.5 w-3.5" /> New project
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {projects.map((p) => (
          <li key={p.id} className="card-elevated flex items-center gap-4 p-4">
            <div className="h-12 w-16 rounded-[6px] bg-charcoal border-hairline overflow-hidden flex-shrink-0">
              {p.image_url ? (
                <img src={p.image_url} alt="" className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] text-snow truncate">{p.title}</p>
              <p className="text-[11px] text-steel truncate">/{p.slug} · {p.year ?? "—"}</p>
            </div>
            <button
              onClick={() => setEditing(p)}
              className="inline-flex items-center gap-1.5 rounded-[8px] border-hairline bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-fog hover:text-snow"
            >
              <Pencil className="h-3 w-3" /> Edit
            </button>
            <button
              onClick={() => {
                if (confirm(`Delete "${p.title}"?`)) remove.mutate(p.id);
              }}
              className="inline-flex items-center gap-1.5 rounded-[8px] border-hairline bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-coral hover:bg-coral/10"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </li>
        ))}
      </ul>

      {editing !== null ? (
        <ProjectForm
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={async (values: any) => {
            await upsert({ data: values });
            qc.invalidateQueries({ queryKey: ["projects"] });
            toast.success("Saved");
            setEditing(null);
          }}
        />
      ) : null}
    </div>
  );
}

function toLines(arr?: string[] | null) {
  return (arr ?? []).join("\n");
}
function fromLines(s: string) {
  return s.split("\n").map((v) => v.trim()).filter(Boolean);
}

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function ProjectForm({ initial, onClose, onSave }: any) {
  const [values, setValues] = useState({
    id: initial.id,
    slug: initial.slug ?? "",
    title: initial.title ?? "",
    year: initial.year ?? "",
    description: initial.description ?? "",
    tech_stack: toLines(initial.tech_stack),
    features: toLines(initial.features),
    highlights: toLines(initial.highlights),
    role: toLines(initial.role),
    image_url: initial.image_url ?? "",
    project_url: initial.project_url ?? "",
    github_url: initial.github_url ?? "",
    featured: initial.featured ?? false,
    display_order: initial.display_order ?? 0,
    category: (initial.category ?? "fullstack") as "fullstack" | "backend" | "ai",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
      const { error } = await supabase.storage.from("deorepo_images").upload(path, file, { upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from("deorepo_images").getPublicUrl(path);
      setValues((v) => ({ ...v, image_url: data.publicUrl }));
      toast.success("Image uploaded");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        id: values.id || undefined,
        slug: values.slug || slugify(values.title),
        title: values.title,
        year: values.year || null,
        description: values.description,
        tech_stack: fromLines(values.tech_stack),
        features: fromLines(values.features),
        highlights: fromLines(values.highlights),
        role: fromLines(values.role),
        image_url: values.image_url || null,
        project_url: values.project_url || null,
        github_url: values.github_url || null,
        featured: values.featured,
        display_order: Number(values.display_order) || 0,
        category: values.category,
      });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-void/70 backdrop-blur-sm overflow-y-auto p-6">
      <form
        onSubmit={submit}
        className="mx-auto max-w-[720px] my-8 card-elevated p-8 flex flex-col gap-5"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[24px] tracking-[-0.02em]">{values.id ? "Edit project" : "New project"}</h3>
          <button type="button" onClick={onClose} className="text-[12px] text-fog hover:text-snow">Cancel</button>
        </div>

        <Field label="Title">
          <input required value={values.title} onChange={(e) => setValues({ ...values, title: e.target.value, slug: values.slug || slugify(e.target.value) })} className={input} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Slug"><input required value={values.slug} onChange={(e) => setValues({ ...values, slug: e.target.value })} className={input} /></Field>
          <Field label="Year"><input value={values.year} onChange={(e) => setValues({ ...values, year: e.target.value })} className={input} /></Field>
        </div>
        <Field label="Description"><textarea rows={4} value={values.description} onChange={(e) => setValues({ ...values, description: e.target.value })} className={input} /></Field>

        <Field label="Category">
          <div className="flex gap-2">
            {(["fullstack", "backend", "ai"] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setValues({ ...values, category: c })}
                className={`rounded-full px-4 py-1.5 text-[12px] border-hairline transition-colors ${
                  values.category === c
                    ? "bg-bone text-ink border-transparent"
                    : "bg-white/[0.03] text-fog hover:text-snow"
                }`}
              >
                {c === "fullstack" ? "Full Stack" : c === "backend" ? "Backend" : "AI"}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Tech stack (one per line)"><textarea rows={4} value={values.tech_stack} onChange={(e) => setValues({ ...values, tech_stack: e.target.value })} className={input} /></Field>
        <Field label="Key Features (one per line)"><textarea rows={4} value={values.features} onChange={(e) => setValues({ ...values, features: e.target.value })} className={input} /></Field>
        <Field label="Technical Highlights (one per line)"><textarea rows={3} value={values.highlights} onChange={(e) => setValues({ ...values, highlights: e.target.value })} className={input} /></Field>
        <Field label="My Role (one per line)"><textarea rows={3} value={values.role} onChange={(e) => setValues({ ...values, role: e.target.value })} className={input} /></Field>

        <Field label="Preview image">
          <div className="flex flex-col gap-2">
            <input value={values.image_url} placeholder="Paste image URL or upload below" onChange={(e) => setValues({ ...values, image_url: e.target.value })} className={input} />
            <label className="inline-flex items-center gap-2 self-start cursor-pointer rounded-[10px] border-hairline bg-white/[0.03] px-3 py-2 text-[12px] text-fog hover:text-snow">
              <ImagePlus className="h-3.5 w-3.5" />
              {uploading ? "Uploading…" : "Upload image"}
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>
            {values.image_url ? (
              <img src={values.image_url} alt="" className="mt-2 max-h-40 rounded-[8px] border-hairline" />
            ) : null}
          </div>
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Live URL"><input value={values.project_url} onChange={(e) => setValues({ ...values, project_url: e.target.value })} className={input} /></Field>
          <Field label="Github URL"><input value={values.github_url} onChange={(e) => setValues({ ...values, github_url: e.target.value })} className={input} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Display order"><input type="number" value={values.display_order} onChange={(e) => setValues({ ...values, display_order: Number(e.target.value) })} className={input} /></Field>
          <label className="flex items-center gap-3 self-end pb-2">
            <input type="checkbox" checked={values.featured} onChange={(e) => setValues({ ...values, featured: e.target.checked })} className="h-4 w-4" />
            <span className="text-[13px] text-fog">Featured</span>
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="text-[13px] text-fog hover:text-snow px-3 py-2">Cancel</button>
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-[10px] bg-bone px-4 py-2 text-[13px] text-ink hover:bg-snow disabled:opacity-50">
            {saving ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

const input = "rounded-[10px] border-hairline bg-charcoal px-3 py-2 text-[14px] text-snow outline-none focus:ring-2 focus:ring-signal-blue/50 w-full";

function ProfileAdmin() {
  const qc = useQueryClient();
  const { data: settings } = useSuspenseQuery(siteSettingsQuery);
  const update = useServerFn(updateSiteSettings);
  const [avatarUrl, setAvatarUrl] = useState<string>(settings?.avatar_url ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `avatar/${Date.now()}-${slugify(file.name.replace(/\.[^.]+$/, ""))}.${ext}`;
      const { error } = await supabase.storage.from("deorepo_images").upload(path, file, { upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from("deorepo_images").getPublicUrl(path);
      setAvatarUrl(data.publicUrl);
      toast.success("Image uploaded");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function save() {
    setSaving(true);
    try {
      await update({ data: { avatar_url: avatarUrl || null } });
      qc.invalidateQueries({ queryKey: ["site-settings"] });
      toast.success("Profile updated");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-[560px]">
      <div className="mb-6">
        <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Manage</p>
        <h2 className="mt-2 text-[32px] tracking-[-0.02em]">Profile</h2>
      </div>

      <div className="card-elevated p-6 flex flex-col gap-5">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 rounded-full overflow-hidden bg-charcoal border-hairline flex items-center justify-center">
            {avatarUrl ? (
              <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] text-steel uppercase tracking-widest">No avatar</span>
            )}
          </div>
          <div className="flex-1">
            <p className="text-[14px] text-snow">Profile picture</p>
            <p className="text-[12px] text-fog">Shown in the top-right avatar on every page.</p>
          </div>
        </div>

        <Field label="Avatar URL">
          <input value={avatarUrl} placeholder="Paste image URL or upload below" onChange={(e) => setAvatarUrl(e.target.value)} className={input} />
        </Field>

        <label className="inline-flex items-center gap-2 self-start cursor-pointer rounded-[10px] border-hairline bg-white/[0.03] px-3 py-2 text-[12px] text-fog hover:text-snow">
          <ImagePlus className="h-3.5 w-3.5" />
          {uploading ? "Uploading…" : "Upload image"}
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </label>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-[10px] bg-bone px-4 py-2 text-[13px] text-ink hover:bg-snow disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save profile"}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] uppercase tracking-[0.2em] text-steel">{label}</span>
      {children}
    </label>
  );
}

function SkillsAdmin() {
  const qc = useQueryClient();
  const { data: skills } = useSuspenseQuery(skillsQuery);
  const upsert = useServerFn(upsertSkill);
  const del = useServerFn(deleteSkill);
  const [editing, setEditing] = useState<any | null>(null);

  const remove = useMutation({
    mutationFn: (id: string) => del({ data: { id } }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["skills"] });
      toast.success("Deleted");
    },
    onError: (e: any) => toast.error(e.message),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[9px] uppercase tracking-[0.2em] text-steel">Manage</p>
          <h2 className="mt-2 text-[32px] tracking-[-0.02em]">Skills</h2>
        </div>
        <button onClick={() => setEditing({})} className="inline-flex items-center gap-2 rounded-[10px] bg-bone px-4 py-2 text-[13px] text-ink hover:bg-snow">
          <Plus className="h-3.5 w-3.5" /> New skill
        </button>
      </div>

      <ul className="flex flex-col gap-2">
        {skills.map((s) => (
          <li key={s.id} className="card-elevated p-4 flex items-center gap-4">
            <div className="flex-1">
              <p className="text-[14px] text-snow">{s.name}</p>
              <p className="text-[11px] text-steel">{s.year_acquired ?? "—"} · order {s.display_order}</p>
            </div>
            <div className="w-40 flex items-center gap-3">
              <div className="flex-1 h-1 rounded-full bg-charcoal overflow-hidden">
                <div className="h-full bg-signal-blue" style={{ width: `${s.percentage}%` }} />
              </div>
              <span className="text-[12px] text-snow tabular-nums w-10 text-right">{s.percentage}%</span>
            </div>
            <button onClick={() => setEditing(s)} className="inline-flex items-center gap-1.5 rounded-[8px] border-hairline bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-fog hover:text-snow">
              <Pencil className="h-3 w-3" /> Edit
            </button>
            <button
              onClick={() => confirm(`Delete "${s.name}"?`) && remove.mutate(s.id)}
              className="inline-flex items-center gap-1.5 rounded-[8px] border-hairline bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-coral hover:bg-coral/10"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </li>
        ))}
      </ul>

      {editing !== null ? (
        <SkillForm
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={async (values: any) => {
            await upsert({ data: values });
            qc.invalidateQueries({ queryKey: ["skills"] });
            toast.success("Saved");
            setEditing(null);
          }}
        />
      ) : null}
    </div>
  );
}

function SkillForm({ initial, onClose, onSave }: any) {
  const [values, setValues] = useState({
    id: initial.id,
    name: initial.name ?? "",
    percentage: initial.percentage ?? 50,
    year_acquired: initial.year_acquired ?? "",
    category: initial.category ?? "Skills",
    display_order: initial.display_order ?? 0,
  });
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({
        id: values.id || undefined,
        name: values.name,
        percentage: Number(values.percentage),
        year_acquired: values.year_acquired || null,
        category: values.category,
        display_order: Number(values.display_order),
      });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-void/70 backdrop-blur-sm overflow-y-auto p-6">
      <form onSubmit={submit} className="mx-auto max-w-[520px] my-16 card-elevated p-8 flex flex-col gap-4">
        <h3 className="text-[24px] tracking-[-0.02em]">{values.id ? "Edit skill" : "New skill"}</h3>
        <Field label="Name"><input required value={values.name} onChange={(e) => setValues({ ...values, name: e.target.value })} className={input} /></Field>
        <Field label={`Percentage — ${values.percentage}%`}>
          <input type="range" min={0} max={100} value={values.percentage} onChange={(e) => setValues({ ...values, percentage: Number(e.target.value) })} className="w-full accent-signal-blue" />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Year acquired"><input value={values.year_acquired} onChange={(e) => setValues({ ...values, year_acquired: e.target.value })} className={input} /></Field>
          <Field label="Display order"><input type="number" value={values.display_order} onChange={(e) => setValues({ ...values, display_order: Number(e.target.value) })} className={input} /></Field>
        </div>
        <Field label="Category"><input value={values.category} onChange={(e) => setValues({ ...values, category: e.target.value })} className={input} /></Field>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="text-[13px] text-fog hover:text-snow px-3 py-2">Cancel</button>
          <button type="submit" disabled={saving} className="rounded-[10px] bg-bone px-4 py-2 text-[13px] text-ink hover:bg-snow disabled:opacity-50">{saving ? "Saving…" : "Save"}</button>
        </div>
      </form>
    </div>
  );
}