"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { Upload, Trash2, RefreshCw, AlertCircle, ImageIcon } from "lucide-react";

const ALLOWED_TYPES = ["image/webp", "image/jpeg", "image/png", "image/avif"];
const MAX_BYTES = 5 * 1024 * 1024;

interface ImageUploadFieldProps {
  label: string;
  helperText?: string;
  entityId: string;
  slot: "primary" | "secondary" | "category" | "blog";
  imageUrl: string;
  storagePath: string | null;
  onChange: (next: { imageUrl: string; storagePath: string | null }) => void;
}

export default function ImageUploadField({
  label,
  helperText,
  entityId,
  slot,
  imageUrl,
  storagePath,
  onChange,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);

  function uploadFile(file: File) {
    setError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Please upload a WebP, JPEG, PNG, or AVIF image.");
      return;
    }
    if (file.size <= 0 || file.size > MAX_BYTES) {
      setError("Image file must be under 5 MB.");
      return;
    }

    setUploading(true);
    setProgress(5);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("productId", entityId.trim() || "new-product");
    formData.append("slot", slot);
    if (storagePath) {
      formData.append("replacePath", storagePath);
    }

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload/");

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const pct = Math.min(95, Math.round((event.loaded / event.total) * 100));
        setProgress(pct);
      }
    };

    xhr.onload = () => {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";

      let payload: {
        publicUrl?: string;
        storagePath?: string;
        error?: string;
      } = {};
      try {
        payload = JSON.parse(xhr.responseText);
      } catch {
        setError("Unexpected response from upload server.");
        return;
      }

      if (xhr.status < 200 || xhr.status >= 300 || !payload.publicUrl) {
        setError(payload.error ?? "Upload failed. Please try again.");
        return;
      }

      onChange({
        imageUrl: payload.publicUrl,
        storagePath: payload.storagePath ?? null,
      });
    };

    xhr.onerror = () => {
      setUploading(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";
      setError("Network error during upload. Please try again.");
    };

    xhr.send(formData);
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  async function handleRemove() {
    setError(null);
    if (storagePath) {
      setRemoving(true);
      try {
        const res = await fetch("/api/admin/upload/", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ storagePath }),
        });
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as {
            error?: string;
          };
          setError(data.error ?? "Could not delete image from storage.");
          setRemoving(false);
          return;
        }
      } catch {
        setError("Network error while removing image.");
        setRemoving(false);
        return;
      }
      setRemoving(false);
    }

    onChange({ imageUrl: "", storagePath: null });
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[#112f22]/75">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput((prev) => !prev)}
          className="text-[11px] font-medium text-[#112f22]/60 underline-offset-2 hover:text-[#112f22] hover:underline"
        >
          {showUrlInput ? "Hide URL field" : "Use existing path/URL"}
        </button>
      </div>

      {helperText && (
        <p className="text-xs text-[#112f22]/60">{helperText}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/webp,image/jpeg,image/png,image/avif"
        className="hidden"
        onChange={handleFileChange}
      />

      {imageUrl ? (
        <div className="flex flex-col gap-3 rounded-xl border border-[#112f22]/15 bg-[#fbf9f3]/60 p-3 sm:flex-row sm:items-center">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#112f22]/10 bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={label}
              className="h-full w-full object-contain p-1"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <p className="truncate font-mono text-[11px] text-[#112f22]/65">
              {storagePath ?? imageUrl}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={uploading || removing}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#112f22]/20 bg-white px-3 py-1.5 text-xs font-medium text-[#112f22] transition hover:bg-[#112f22]/5 disabled:opacity-50"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Replace Image</span>
              </button>
              <button
                type="button"
                disabled={uploading || removing}
                onClick={handleRemove}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{removing ? "Removing..." : "Remove"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              if (!uploading) inputRef.current?.click();
            }
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-7 text-center transition ${
            dragging
              ? "border-[#112f22] bg-[#112f22]/5"
              : "border-[#112f22]/25 bg-[#fbf9f3]/50 hover:border-[#112f22]/50 hover:bg-white"
          }`}
        >
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#112f22]/5 text-[#112f22]/70">
            {uploading ? (
              <Upload className="h-4 w-4 animate-pulse" />
            ) : (
              <ImageIcon className="h-4 w-4" />
            )}
          </div>
          <p className="text-xs font-medium text-[#112f22]">
            {uploading
              ? "Uploading to Supabase Storage..."
              : "Click to upload or drag & drop"}
          </p>
          <p className="mt-1 text-[11px] text-[#112f22]/55">
            WebP, JPEG, PNG, or AVIF · Max 5 MB
          </p>
        </div>
      )}

      {uploading && (
        <div className="space-y-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#112f22]/10">
            <div
              className="h-full rounded-full bg-[#112f22] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-[11px] tabular-nums text-[#112f22]/60">
            Uploading... {progress}%
          </p>
        </div>
      )}

      {showUrlInput && (
        <input
          type="text"
          value={imageUrl}
          onChange={(e) =>
            onChange({
              imageUrl: e.target.value,
              storagePath: null,
            })
          }
          placeholder="/images/products/... or https://..."
          className="w-full rounded-lg border border-[#112f22]/20 bg-white px-3 py-2 font-mono text-xs text-[#112f22] outline-none focus:border-[#112f22]"
        />
      )}

      {error && (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-xs text-red-700"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
