"use client";
import { useState } from "react";
import { compressPhoto } from "./utils";
import { smallBtn } from "./EditorFields";

export default function PhotoField({ value, onChange }: { value: string; onChange: (dataUrl: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pick(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await compressPhoto(file));
    } catch (e) {
      setError(e instanceof Error ? e.message : "That photo could not be used.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-line bg-paper">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="Your invitation photo" className="h-full w-full object-cover" />
          ) : (
            <span className="px-2 text-center text-xs text-muted">No photo yet</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            id="invite-photo"
            type="file"
            accept="image/*"
            className="peer sr-only"
            onChange={(e) => {
              void pick(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <label htmlFor="invite-photo" className={`${smallBtn} cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rose`}>
            {busy ? "Preparing photo" : value ? "Replace photo" : "Choose a photo"}
          </label>
          {value && (
            <button type="button" onClick={() => onChange("")} className={smallBtn}>
              Remove
            </button>
          )}
        </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted">We shrink it to fit (up to 1200 pixels wide). A portrait photo of the celebrant or couple looks best.</p>
      {error && (
        <p role="alert" className="mt-2 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
