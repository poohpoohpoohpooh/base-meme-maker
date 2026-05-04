"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { WalletConnectPlaceholder } from "@/components/WalletConnectPlaceholder";
import { ExportButton } from "./ExportButton";
import { ImageUploader } from "./ImageUploader";
import { MemeCanvasPreview } from "./MemeCanvasPreview";
import type { MemeSettings, MemeTextColor, UploadedImage } from "./types";

const DEFAULT_SETTINGS: MemeSettings = {
  topText: "Based builders",
  bottomText: "Ship different",
  caption: "",
  fontSize: 76,
  textColor: "white",
  textShadow: true,
  showBaseBadge: true,
  showBasedLabel: true,
};

const colorOptions: Array<{
  value: MemeTextColor;
  label: string;
  className: string;
}> = [
  { value: "white", label: "White", className: "bg-white" },
  { value: "black", label: "Black", className: "bg-slate-950" },
  { value: "base", label: "Base blue", className: "bg-blue-600" },
];

export function MemeEditor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [settings, setSettings] = useState<MemeSettings>(DEFAULT_SETTINGS);
  const [uploadError, setUploadError] = useState("");
  const [renderError, setRenderError] = useState("");
  const [isPreviewReady, setIsPreviewReady] = useState(false);

  useEffect(() => {
    return () => {
      if (image?.url) {
        URL.revokeObjectURL(image.url);
      }
    };
  }, [image]);

  const handleImageChange = useCallback((nextImage: UploadedImage | null) => {
    setImage((current) => {
      if (current?.url) {
        URL.revokeObjectURL(current.url);
      }
      return nextImage;
    });
    setRenderError("");
  }, []);

  const handleRenderStateChange = useCallback((ready: boolean) => {
    setIsPreviewReady(ready);
  }, []);

  const handleRenderError = useCallback((message: string) => {
    setRenderError(message);
  }, []);

  function updateSetting<Key extends keyof MemeSettings>(
    key: Key,
    value: MemeSettings[Key],
  ) {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));
  }

  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
      <div className="flex min-w-0 flex-col gap-4">
        <WalletConnectPlaceholder />
        <ImageUploader
          image={image}
          error={uploadError}
          onImageChange={handleImageChange}
          onError={setUploadError}
        />

        <section className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Text</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Keep it short, loud, and easy to read in the feed.
            </p>
          </div>

          <div className="mt-4 grid gap-4">
            <TextField
              label="Top text"
              value={settings.topText}
              onChange={(value) => updateSetting("topText", value)}
              placeholder="Top line"
            />
            <TextField
              label="Bottom text"
              value={settings.bottomText}
              onChange={(value) => updateSetting("bottomText", value)}
              placeholder="Bottom line"
            />
            <TextField
              label="Small caption"
              value={settings.caption}
              onChange={(value) => updateSetting("caption", value)}
              placeholder="Optional caption"
            />

            <label className="grid gap-2">
              <span className="text-sm font-semibold text-slate-800">
                Font size: {settings.fontSize}px
              </span>
              <input
                type="range"
                min="44"
                max="118"
                value={settings.fontSize}
                onChange={(event) =>
                  updateSetting("fontSize", Number(event.target.value))
                }
                className="h-8 w-full accent-[#0052ff]"
              />
            </label>

            <fieldset className="grid gap-2">
              <legend className="text-sm font-semibold text-slate-800">
                Text color
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {colorOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateSetting("textColor", option.value)}
                    className={`flex min-h-12 items-center justify-center gap-2 rounded-lg border px-2 text-sm font-semibold transition ${
                      settings.textColor === option.value
                        ? "border-[#0052ff] bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <span
                      className={`h-4 w-4 rounded-full border border-slate-300 ${option.className}`}
                    />
                    <span className="truncate">{option.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-3">
              <Toggle
                label="Text shadow"
                checked={settings.textShadow}
                onChange={(checked) => updateSetting("textShadow", checked)}
              />
              <Toggle
                label="BASE badge"
                checked={settings.showBaseBadge}
                onChange={(checked) => updateSetting("showBaseBadge", checked)}
              />
              <Toggle
                label="Based Meme label"
                checked={settings.showBasedLabel}
                onChange={(checked) => updateSetting("showBasedLabel", checked)}
              />
            </div>
          </div>
        </section>
      </div>

      <div className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-6">
        <MemeCanvasPreview
          canvasRef={canvasRef}
          image={image}
          settings={settings}
          onRenderStateChange={handleRenderStateChange}
          onError={handleRenderError}
        />

        {renderError ? (
          <p role="alert" className="text-sm font-medium text-red-600">
            {renderError}
          </p>
        ) : null}

        <div className="pb-[max(env(safe-area-inset-bottom),0px)]">
          <ExportButton
            canvasRef={canvasRef}
            disabled={!image || !isPreviewReady}
            onError={setRenderError}
          />
        </div>
      </div>
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-800">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        maxLength={80}
        className="min-h-14 w-full rounded-lg border border-slate-200 bg-white px-4 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-[#0052ff] focus:ring-4 focus:ring-blue-100"
      />
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex min-h-14 items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4">
      <span className="text-sm font-semibold text-slate-800">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-6 w-6 accent-[#0052ff]"
      />
    </label>
  );
}
