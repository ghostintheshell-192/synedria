import { notFound, redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import GroupEditForm, {
  type EditableGroup,
} from "@/components/groups/GroupEditForm";
import { getActiveCertifications } from "@/lib/certifications";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "groups" });
  return {
    title: t("editTitle"),
    robots: { index: false, follow: false },
  };
}

export default async function EditGroupPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/${locale}/login`);
  }

  const { data: group } = await supabase
    .from("groups")
    .select(
      "id, slug, name, certification_id, skill_tag, objective, city, preferred_format, entry_mode, progress_mode, deadline, roadmap_url, meeting_place, study_mode, climate, expected_attendance, description",
    )
    .eq("slug", slug)
    .single<EditableGroup>();

  if (!group) notFound();

  // Editing is a referent-only capability, and the referent is a role in
  // group_members — not groups.created_by, which confers no rights (ADR-005).
  // This mirrors the RLS UPDATE policy; a non-referent who reaches this URL is
  // sent to the public page rather than shown a form the database would reject.
  const { data: membership } = await supabase
    .from("group_members")
    .select("role")
    .eq("group_id", group.id)
    .eq("user_id", user.id)
    .single<{ role: string }>();

  if (membership?.role !== "referent") {
    redirect(`/${locale}/groups/${slug}`);
  }

  const certifications = await getActiveCertifications(supabase);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <GroupEditForm group={group} certifications={certifications} />
    </div>
  );
}
