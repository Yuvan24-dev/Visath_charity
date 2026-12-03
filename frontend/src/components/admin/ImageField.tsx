"use client";

import { useRef, useState } from "react";
import { api } from "@/lib/api";

type UploadSignature = {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
};

type CloudinaryUploadResponse = {
  secure_url?: string;
  error?: { message?: string };
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export default function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (url: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [fileName, setFileName] = useState("");

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.currentTarget;
    const file = input.files?.[0];

    if (!file) return;

    setBusy(true);
    setErr("");
    setFileName("");

    try {
      if (!ALLOWED_TYPES.includes(file.type)) {
        throw new Error("Choose a JPG, PNG, WEBP, or GIF image.");
      }

      if (file.size > MAX_FILE_SIZE) {
        throw new Error("Image must be 5 MB or smaller.");
      }

      // Ask the backend for a short-lived upload signature.
      const signature = await api<UploadSignature>("/admin/uploads/sign", {
        method: "POST",
      });

      // Upload directly to Cloudinary.
      const formData = new FormData();

      formData.append("file", file);
      formData.append("api_key", signature.apiKey);
      formData.append("timestamp", String(signature.timestamp));
      formData.append("folder", signature.folder);
      formData.append("signature", signature.signature);

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        },
      );

      const result: CloudinaryUploadResponse = await response.json();

      if (!response.ok || !result.secure_url) {
        throw new Error(
          result.error?.message || "Cloudinary image upload failed.",
        );
      }

      onChange(result.secure_url);
      setFileName(file.name);
    } catch (error: unknown) {
      setErr(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setBusy(false);
      input.value = "";
    }
  }

  function removeImage() {
    onChange("");
    setFileName("");
    setErr("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          {/* Upload icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-slate-600"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="m21 15-5-5L5 21" />
              <path d="M12 12v6" />
              <path d="M9.5 14.5 12 12l2.5 2.5" />
            </svg>
          </div>

          {/* Upload details */}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900">
              Upload a photo
            </p>

            <p className="mt-1 text-xs text-slate-500">
              PNG, JPG, WEBP or GIF · Max 5 MB
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Select an image to upload for this program.
            </p>
          </div>

          {/* Hidden file input */}
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={pick}
            disabled={busy}
            className="hidden"
          />

          {/* Choose photo button */}
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 16V4" />
              <path d="m7 9 5-5 5 5" />
              <path d="M20 16.5v2A2.5 2.5 0 0 1 17.5 21h-11A2.5 2.5 0 0 1 4 18.5v-2" />
            </svg>

            {busy ? "Uploading..." : "Choose Photo"}
          </button>
        </div>

        {/* Selected image preview */}
        {value && (
          <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
            <img
              src={value}
              alt="Selected program photo"
              className="h-16 w-20 shrink-0 rounded-lg border border-slate-200 object-cover"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-800">
                {fileName || "Current photo"}
              </p>

              <p className="mt-1 text-xs text-green-600">
                {busy ? "Uploading..." : "Photo uploaded successfully"}
              </p>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={removeImage}
              className="shrink-0 text-sm font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {/* Upload error */}
      {err && (
        <p role="alert" className="text-xs text-red-600">
          {err}
        </p>
      )}
    </div>
  );
}
