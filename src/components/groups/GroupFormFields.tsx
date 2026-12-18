"use client";

import { useTranslations } from "next-intl";
import CertificationCombobox, {
  type CertOption,
} from "@/components/groups/CertificationCombobox";
import {
  ENTRY_MODES,
  FORMATS,
  PROGRESS_MODES,
  type GroupFormState,
  type GroupEntryMode,
  type ProgressMode,
} from "@/components/groups/useGroupForm";
import type { PreferredFormat } from "@/types/database";

// Repeated on every input in the form; named so the twelve call sites cannot
// drift apart one edit at a time.
const inputClass =
  "w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-stone-900 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-100";

const labelClass =
  "mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300";

/**
 * Every field of a group, shared by the create and edit forms. Holds no state
 * of its own — it renders whatever `form` gives it — so the two callers differ
 * only in their heading, their submit button and what they do with the payload.
 */
export default function GroupFormFields({
  form,
  certifications,
}: {
  form: GroupFormState;
  certifications: CertOption[];
}) {
  const t = useTranslations("groups");
  const tProfile = useTranslations("profile");
  const tContact = useTranslations("contact");

  const { values, set, setSkillTag, handleCertChange, selectedCert } = form;

  return (
    <>
      {/* Title: custom name, or derived from the linked certification (FR-10a) */}
      <fieldset>
        <legend className="mb-2 block text-sm font-medium text-stone-700 dark:text-stone-300">
          {t("titleModeLabel")}
        </legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          {(["custom", "derived"] as const).map((mode) => (
            <label
              key={mode}
              className="flex items-center gap-2 text-sm text-stone-700 dark:text-stone-300"
            >
              <input
                type="radio"
                name="titleMode"
                value={mode}
                checked={values.titleMode === mode}
                onChange={() => set("titleMode", mode)}
                className="accent-amber-600"
              />
              {t(`titleModeOption.${mode}`)}
            </label>
          ))}
        </div>
      </fieldset>

      {values.titleMode === "custom" && (
        <div>
          <label className={labelClass}>{t("groupName")} *</label>
          <input
            type="text"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            required
            className={inputClass}
          />
        </div>
      )}

      {/* Certification link (FR-9): highlighted so the (optional) link is
          noticed. Required when the title is derived from it. */}
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 dark:border-amber-800/60 dark:bg-amber-950/30">
        <label className="mb-1 block text-sm font-medium text-stone-800 dark:text-stone-200">
          {t("certification")}{" "}
          {values.titleMode === "derived" ? "*" : `(${t("optional")})`}
        </label>
        <p className="mb-3 text-xs text-stone-600 dark:text-stone-400">
          {t("certificationLead")}
        </p>
        <CertificationCombobox
          options={certifications}
          value={values.certificationId}
          onChange={handleCertChange}
        />
        {values.titleMode === "derived" && (
          <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
            {t("titleDerivedHint")}
          </p>
        )}
        <p className="mt-2 text-sm">
          <a
            href={`mailto:${tContact("email")}?subject=${encodeURIComponent(
              t("suggestEmailSubject"),
            )}&body=${encodeURIComponent(t("suggestEmailBody"))}`}
            className="font-medium text-amber-700 underline hover:text-amber-600 dark:text-amber-500 dark:hover:text-amber-400"
          >
            {t("suggestCertification")}
          </a>
        </p>
      </div>

      <div>
        <label className={labelClass}>{t("skillTag")} *</label>
        <input
          type="text"
          value={values.skillTag}
          onChange={(e) => setSkillTag(e.target.value)}
          placeholder={t("skillTagPlaceholder")}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>
          {t("objective")} {values.certificationId ? `(${t("optional")})` : "*"}
        </label>
        {selectedCert && (
          <p className="mb-2 flex items-center gap-1.5 rounded-md bg-stone-100 px-3 py-2 text-sm text-stone-600 dark:bg-stone-800 dark:text-stone-400">
            <span aria-hidden>🎓</span>
            {t("objectiveFromCert", { name: selectedCert.name })}
          </p>
        )}
        <textarea
          value={values.objective}
          onChange={(e) => set("objective", e.target.value)}
          placeholder={
            values.certificationId
              ? t("objectiveExtraPlaceholder")
              : t("objectivePlaceholder")
          }
          required={!values.certificationId}
          rows={3}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>{tProfile("city")} *</label>
        <input
          type="text"
          value={values.city}
          onChange={(e) => set("city", e.target.value)}
          placeholder={tProfile("cityPlaceholder")}
          required
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>{tProfile("preferredFormat")}</label>
          <select
            value={values.preferredFormat}
            onChange={(e) =>
              set("preferredFormat", e.target.value as PreferredFormat)
            }
            className={inputClass}
          >
            {FORMATS.map((f) => (
              <option key={f} value={f}>
                {tProfile(`format.${f}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>{t("entryMode")}</label>
          <select
            value={values.entryMode}
            onChange={(e) => set("entryMode", e.target.value as GroupEntryMode)}
            className={inputClass}
          >
            {ENTRY_MODES.map((m) => (
              <option key={m} value={m}>
                {t(`entryModeOption.${m}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>{t("progressMode")}</label>
        <select
          value={values.progressMode}
          onChange={(e) => set("progressMode", e.target.value as ProgressMode)}
          className={inputClass}
        >
          {PROGRESS_MODES.map((m) => (
            <option key={m} value={m}>
              {t(`progressModeOption.${m}`)}
            </option>
          ))}
        </select>
      </div>

      {(values.progressMode === "deadline" ||
        values.progressMode === "both") && (
        <div>
          <label className={labelClass}>{t("deadline")}</label>
          <input
            type="date"
            value={values.deadline}
            onChange={(e) => set("deadline", e.target.value)}
            className={inputClass}
          />
        </div>
      )}

      {/* Optional fields */}
      <details className="rounded-md border border-stone-200 p-4 dark:border-stone-700">
        <summary className="cursor-pointer text-sm font-medium text-stone-700 dark:text-stone-300">
          {t("optionalFields")}
        </summary>
        <div className="mt-4 space-y-4">
          <div>
            <label className={labelClass}>{t("roadmapUrl")}</label>
            <input
              type="url"
              value={values.roadmapUrl}
              onChange={(e) => set("roadmapUrl", e.target.value)}
              placeholder="https://roadmap.sh/devops"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>{t("meetingPlace")}</label>
            <input
              type="text"
              value={values.meetingPlace}
              onChange={(e) => set("meetingPlace", e.target.value)}
              placeholder={t("meetingPlacePlaceholder")}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>{t("studyMode")}</label>
            <input
              type="text"
              value={values.studyMode}
              onChange={(e) => set("studyMode", e.target.value)}
              placeholder={t("studyModePlaceholder")}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>{t("climate")}</label>
            <input
              type="text"
              value={values.climate}
              onChange={(e) => set("climate", e.target.value)}
              placeholder={t("climatePlaceholder")}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>{t("expectedAttendance")}</label>
            <input
              type="text"
              value={values.expectedAttendance}
              onChange={(e) => set("expectedAttendance", e.target.value)}
              placeholder={t("expectedAttendancePlaceholder")}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>{t("description")}</label>
            <textarea
              value={values.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
              className={inputClass}
            />
          </div>
        </div>
      </details>
    </>
  );
}
