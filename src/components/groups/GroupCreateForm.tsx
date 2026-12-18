"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { generateSlug } from "@/lib/slug";
import type { CertOption } from "@/components/groups/CertificationCombobox";
import GroupFormFields from "@/components/groups/GroupFormFields";
import { useGroupForm } from "@/components/groups/useGroupForm";

export default function GroupCreateForm({
  userId,
  certifications,
}: {
  userId: string;
  certifications: CertOption[];
}) {
  const t = useTranslations("groups");
  const supabase = createClient();
  const router = useRouter();

  const form = useGroupForm(certifications);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const problem = form.validate();
    if (problem === "silent") return;
    if (problem) {
      setError(t(problem));
      return;
    }

    setSaving(true);
    setError("");

    let slug = generateSlug(form.derivedTitle);

    // Check for slug collision and add suffix if needed
    const { data: existing } = await supabase
      .from("groups")
      .select("slug")
      .like("slug", `${slug}%`);

    if (existing && existing.length > 0) {
      const existingSlugs = new Set(existing.map((g) => g.slug));
      if (existingSlugs.has(slug)) {
        let suffix = 2;
        while (existingSlugs.has(`${slug}-${suffix}`)) {
          suffix++;
        }
        slug = `${slug}-${suffix}`;
      }
    }

    const { data: group, error: insertError } = await supabase
      .from("groups")
      .insert({ ...form.buildPayload(), slug, created_by: userId })
      .select("id, slug")
      .single();

    if (insertError || !group) {
      setError(t("createError"));
      setSaving(false);
      return;
    }

    // Add creator as referent member. If this is silently dropped the group is
    // left with no referent, so the failure must surface instead of navigating.
    const { data: member, error: memberError } = await supabase
      .from("group_members")
      .insert({
        group_id: group.id,
        user_id: userId,
        role: "referent",
      })
      .select("group_id");

    if (memberError || !member?.length) {
      setError(t("referentError"));
      setSaving(false);
      return;
    }

    router.push(`/groups/${group.slug}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-50">
        {t("createTitle")}
      </h1>
      <p className="text-sm text-stone-500 dark:text-stone-400">
        {t("createHint")}
      </p>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      <GroupFormFields form={form} certifications={certifications} />

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-stone-900 hover:bg-amber-500 disabled:opacity-50 dark:bg-amber-500 dark:text-stone-900 dark:hover:bg-amber-400"
      >
        {saving ? t("creating") : t("createButton")}
      </button>
    </form>
  );
}
