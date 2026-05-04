"use client";

import type { ChangeEvent } from "react";
import Image from "next/image";
import type { UploadedImage } from "./types";

type ImageUploaderProps = {
  image: UploadedImage | null;
  error: string;
  onImageChange: (image: UploadedImage | null) => void;
  onError: (message: string) => void;
};

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function ImageUploader({
  image,
  error,
  onImageChange,
  onError,
}: ImageUploaderProps) {
  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!ACCEPTED_TYPES.includes(file.type)) {
      onError("Upload a PNG, JPG, or WebP image.");
      event.target.value = "";
      return;
    }

    onError("");
    onImageChange({
      file,
      url: URL.createObjectURL(file),
    });
  }

  return (
    <section className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-base font-semibold text-slate-950">Image</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Upload a PNG, JPG, or WebP. Everything stays in your browser.
          </p>
        </div>

        <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#0052ff]/35 bg-blue-50 px-4 py-7 text-center transition hover:border-[#0052ff] hover:bg-blue-100/70">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0052ff] text-xl font-black text-white">
            +
          </span>
          <span className="mt-3 text-base font-bold text-blue-700">
            Choose image
          </span>
          <span className="mt-1 max-w-64 text-sm leading-5 text-slate-600">
            Works best with square or vertical images
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>

        {error ? (
          <p role="alert" className="text-sm font-medium text-red-600">
            {error}
          </p>
        ) : null}

        {image ? (
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <Image
              src={image.url}
              alt="Uploaded meme source preview"
              width={800}
              height={800}
              unoptimized
              className="max-h-64 w-full object-contain"
            />
            <div className="truncate border-t border-slate-200 px-3 py-2 text-xs text-slate-500">
              {image.file.name}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
