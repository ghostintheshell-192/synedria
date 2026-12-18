"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import type { CertOption } from "@/components/groups/CertificationCombobox";
import GroupFormFields from "@/components/groups/GroupFormFields";
import {
  useGroupForm,
  type GroupEntryMode,
  type ProgressMode,
} from "@/components/groups/useGroupForm";
import type { PreferredFormat } from "@/types/database";

// The subset of a group's columns the form edits. Identity (slug, created_by)
// and lifecycle (status) are deliberately absent — the first two are frozen by
// migration 00013, and status is owned by CloseGroupButton.
export type EditableGroup = {
  id: string;
  slug: string;
  name: string | null;
  certification_id: string | null;
  skill_tag: string;
  objective: string | null;
  city: string;
  preferred_format: string;
  entry_mode: string;
  progress_mode: string;
  deadline: string | null;
  roadmap_url: string | null;
  meeting_place: string | null;
  study_mode: string | null;
  climate: string | null;
  expected_attendance: string | null;
  description: string | null;
};

export default function GroupEditForm({
  group,
  certifications,
}: {
  group: EditableGroup;
  certifications: CertOption[];
}) {
  const t = useTranslations("groups");
  const supabase = createClient();
  const router = useRouter();

  const form = useGroupForm(certifications, {
    // A group whose title is derived carries a certification and a null name;
    // otherwise the custom name is authoritative.
    titleMode: group.name ? "custom" : "derived",
    certificationId: group.certification_id,
    name: group.name ?? "",
    skillTag: group.skill_tag,
    objective: group.objective ?? "",
    city: group.city,
    preferredFormat: group.preferred_format as PreferredFormat,
    entryMode: group.entry_mode as GroupEntryMode,
    progressMode: group.progress_mode as ProgressMode,
    deadline: group.deadline ?? "",
    roadmapUrl: group.roadmap_url ?? "",
    meetingPlace: group.meeting_place ?? "",
    studyMode: group.study_mode ?? "",
    climate: group.climate ?? "",
    expectedAttendance: group.expected_attendance ?? "",
    description: group.description ?? "",
  });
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

    // No slug recompute: the URL is frozen at creation (migration 00013), so a
    // rename changes the title but never the link. No second write either — the
    // referent row already exists. .select() is required to tell a real update
    // from an RLS-blocked no-op: PostgREST answers 204 for both, so an empty
    // data array is the only signal that the row did not match.
    const { data, error: updateError } = await supabase
      .from("groups")
      .update(form.buildPayload())
      .eq("id", group.id)
      .select("id");

    if (updateError || !data?.length) {
      setError(t("saveError"));
      setSaving(false);
      return;
    }

    router.push(`/groups/${group.slug}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-50">
        {t("editTitle")}
      </h1>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      <GroupFormFields form={form} certifications={certifications} />

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-md bg-amber-600 px-4 py-2 text-sm font-medium text-stone-900 hover:bg-amber-500 disabled:opacity-50 dark:bg-amber-500 dark:text-stone-900 dark:hover:bg-amber-400"
      >
        {saving ? t("saving") : t("saveButton")}
      </button>
    </form>
  );
}
