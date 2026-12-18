"use client";

import { useState } from "react";
import type { PreferredFormat } from "@/types/database";
import type { CertOption } from "@/components/groups/CertificationCombobox";

export type GroupEntryMode = "approval" | "open";
export type ProgressMode = "accumulation" | "deadline" | "both";
export type TitleMode = "custom" | "derived";

export const FORMATS: PreferredFormat[] = ["in_person", "hybrid", "online"];
export const ENTRY_MODES: GroupEntryMode[] = ["approval", "open"];
export const PROGRESS_MODES: ProgressMode[] = [
  "accumulation",
  "deadline",
  "both",
];

export type GroupFormValues = {
  titleMode: TitleMode;
  certificationId: string | null;
  name: string;
  skillTag: string;
  objective: string;
  city: string;
  preferredFormat: PreferredFormat;
  entryMode: GroupEntryMode;
  progressMode: ProgressMode;
  deadline: string;
  roadmapUrl: string;
  meetingPlace: string;
  studyMode: string;
  climate: string;
  expectedAttendance: string;
  description: string;
};

const DEFAULTS: GroupFormValues = {
  titleMode: "custom",
  certificationId: null,
  name: "",
  skillTag: "",
  objective: "",
  city: "",
  preferredFormat: "in_person",
  entryMode: "approval",
  progressMode: "accumulation",
  deadline: "",
  roadmapUrl: "",
  meetingPlace: "",
  studyMode: "",
  climate: "",
  expectedAttendance: "",
  description: "",
};

/**
 * State, validation and payload shape shared by the create and edit forms.
 *
 * The two differ only in what they do on submit — insert plus referent
 * bootstrap versus update — while the fields, their interdependencies and the
 * DB CHECKs they have to satisfy are identical. Keeping that in one place is
 * what stops the pair from drifting: a new column added to one form but not the
 * other is the failure mode this guards against.
 */
export function useGroupForm(
  certifications: CertOption[],
  initial?: Partial<GroupFormValues>,
) {
  const [values, setValues] = useState<GroupFormValues>({
    ...DEFAULTS,
    ...initial,
  });

  // On create, selecting a certification seeds the skill tag from the issuer
  // until the user types their own. On edit there is nothing to seed: whatever
  // is in the field is already the referent's choice, possibly refined over
  // months, so it starts "touched" and is never overwritten.
  const [skillTagTouched, setSkillTagTouched] = useState(initial !== undefined);

  function set<K extends keyof GroupFormValues>(
    key: K,
    value: GroupFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  const selectedCert = certifications.find(
    (c) => c.id === values.certificationId,
  );

  // Title comes from a custom name OR is derived from the linked certification
  // (FR-10a) — mirrors the DB CHECK (name OR certification_id).
  const derivedTitle =
    values.titleMode === "custom" ? values.name.trim() : selectedCert?.name ?? "";

  function setSkillTag(value: string) {
    set("skillTag", value);
    setSkillTagTouched(true);
  }

  // Selecting a certification seeds the skill tag as a soft, editable default
  // from the issuer (e.g. "AWS") — more concrete and searchable than the coarse
  // category. The objective is NOT pre-filled: "prepare for certification X" is
  // shown as a derived, read-only line and implied by certification_id, never
  // mixed into the user's free text. On deselect, the untouched tag is cleared.
  function handleCertChange(id: string | null) {
    const cert = id ? certifications.find((c) => c.id === id) : null;
    setValues((prev) => ({
      ...prev,
      certificationId: id,
      skillTag: skillTagTouched ? prev.skillTag : cert?.issuerName ?? "",
    }));
  }

  /**
   * Returns a translation key when the form must show an error, `"silent"` when
   * the browser's own `required` handling already surfaces it, and null when
   * the form is submittable. The split exists because the certification
   * combobox has no native validation, so it is the one field that would fail
   * the submit with nothing on screen to explain why.
   */
  function validate(): string | "silent" | null {
    if (values.titleMode === "custom" && !values.name.trim()) return "silent";
    if (!values.skillTag.trim() || !values.city.trim()) return "silent";
    if (values.titleMode === "derived" && !selectedCert) {
      return "certificationRequired";
    }
    // The objective is required only when no certification is linked — the
    // certification implies the goal (mirrors the DB CHECK objective OR
    // certification_id).
    if (!values.certificationId && !values.objective.trim()) return "silent";
    return null;
  }

  /** The `groups` columns both forms write. Excludes slug and created_by, which
   *  are set once at creation and frozen by migration 00013. */
  function buildPayload() {
    return {
      name: values.titleMode === "custom" ? values.name.trim() : null,
      certification_id: values.certificationId,
      skill_tag: values.skillTag.trim(),
      objective: values.objective.trim() || null,
      city: values.city.trim(),
      preferred_format: values.preferredFormat,
      entry_mode: values.entryMode,
      progress_mode: values.progressMode,
      deadline: values.deadline || null,
      roadmap_url: values.roadmapUrl.trim() || null,
      meeting_place: values.meetingPlace.trim() || null,
      study_mode: values.studyMode.trim() || null,
      climate: values.climate.trim() || null,
      expected_attendance: values.expectedAttendance.trim() || null,
      description: values.description.trim() || null,
    };
  }

  return {
    values,
    set,
    setSkillTag,
    handleCertChange,
    selectedCert,
    derivedTitle,
    validate,
    buildPayload,
  };
}

export type GroupFormState = ReturnType<typeof useGroupForm>;
