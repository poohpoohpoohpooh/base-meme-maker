"use client";

import { useEffect, useState } from "react";
import type { RefObject } from "react";
import type { MemeSettings, UploadedImage } from "./types";

type MemeCanvasPreviewProps = {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  image: UploadedImage | null;
  settings: MemeSettings;
  onRenderStateChange: (ready: boolean) => void;
  onError: (message: string) => void;
};

const BASE_BLUE = "#0052ff";
const INK = "#0f172a";
const CANVAS_SIZE = 1080;
const FRAME = 64;

const textColorMap = {
  white: "#ffffff",
  black: "#050505",
  base: BASE_BLUE,
};

export function MemeCanvasPreview({
  canvasRef,
  image,
  settings,
  onRenderStateChange,
  onError,
}: MemeCanvasPreviewProps) {
  const [status, setStatus] = useState("Upload an image to preview your meme.");

  useEffect(() => {
    let cancelled = false;

    async function drawMeme() {
      const canvas = canvasRef.current;
      if (!canvas) {
        return;
      }

      const context = canvas.getContext("2d");
      if (!context) {
        onError("Canvas is not supported in this browser.");
        onRenderStateChange(false);
        return;
      }

      canvas.width = CANVAS_SIZE;
      canvas.height = CANVAS_SIZE;

      context.fillStyle = "#eff6ff";
      context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

      drawFrame(context);

      if (!image) {
        drawEmptyState(context);
        setStatus("Upload an image to preview your meme.");
        onRenderStateChange(false);
        return;
      }

      setStatus("Preparing preview...");
      onRenderStateChange(false);

      const source = new Image();
      source.crossOrigin = "anonymous";
      source.decoding = "async";
      source.src = image.url;

      try {
        await source.decode();
      } catch {
        await new Promise<void>((resolve, reject) => {
          source.onload = () => resolve();
          source.onerror = () => reject(new Error("Image could not be loaded."));
        });
      }

      if (cancelled) {
        return;
      }

      drawFrame(context);
      drawImageCover(context, source);
      drawOverlay(context, settings);

      setStatus("Preview ready.");
      onRenderStateChange(true);
    }

    drawMeme().catch(() => {
      if (!cancelled) {
        onError("We could not render that image. Try another file.");
        onRenderStateChange(false);
        setStatus("Preview failed.");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [canvasRef, image, onError, onRenderStateChange, settings]);

  return (
    <section className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-950">Preview</h2>
          <p className="mt-1 text-sm text-slate-600">{status}</p>
        </div>
        <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
          PNG
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-blue-100 bg-blue-50 p-2">
        <canvas
          ref={canvasRef}
          aria-label="Base meme preview"
          className="block aspect-square w-full rounded-md bg-white shadow-sm"
        />
      </div>
    </section>
  );
}

function drawFrame(context: CanvasRenderingContext2D) {
  const inner = CANVAS_SIZE - FRAME * 2;

  context.fillStyle = BASE_BLUE;
  context.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  context.fillStyle = "#ffffff";
  context.fillRect(FRAME, FRAME, inner, inner);

  context.lineWidth = FRAME;
  context.strokeStyle = BASE_BLUE;
  context.strokeRect(
    FRAME / 2,
    FRAME / 2,
    CANVAS_SIZE - FRAME,
    CANVAS_SIZE - FRAME,
  );

  context.lineWidth = 10;
  context.strokeStyle = "#ffffff";
  context.strokeRect(FRAME + 6, FRAME + 6, inner - 12, inner - 12);
}

function drawEmptyState(context: CanvasRenderingContext2D) {
  const x = FRAME + 18;
  const y = FRAME + 18;
  const size = CANVAS_SIZE - FRAME * 2 - 36;

  context.fillStyle = "#eff6ff";
  context.fillRect(x, y, size, size);

  context.strokeStyle = "rgba(0,82,255,0.18)";
  context.lineWidth = 4;
  for (let offset = 90; offset < size; offset += 140) {
    context.beginPath();
    context.moveTo(x + offset, y);
    context.lineTo(x, y + offset);
    context.stroke();
  }

  context.fillStyle = "#ffffff";
  roundRect(context, CANVAS_SIZE / 2 - 170, CANVAS_SIZE / 2 - 190, 340, 340, 48);
  context.fill();

  context.fillStyle = BASE_BLUE;
  context.font = "900 96px Arial, Helvetica, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("BASE", CANVAS_SIZE / 2, CANVAS_SIZE / 2 - 42);

  context.fillStyle = INK;
  context.font = "800 44px Arial, Helvetica, sans-serif";
  context.fillText("Upload an image", CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 70);

  context.fillStyle = "#475569";
  context.font = "500 30px Arial, Helvetica, sans-serif";
  context.fillText("Then add text and export a PNG", CANVAS_SIZE / 2, CANVAS_SIZE / 2 + 124);
}

function drawImageCover(context: CanvasRenderingContext2D, image: HTMLImageElement) {
  const imageArea = {
    x: FRAME + 8,
    y: FRAME + 8,
    width: CANVAS_SIZE - FRAME * 2 - 16,
    height: CANVAS_SIZE - FRAME * 2 - 16,
  };
  const scale = Math.max(imageArea.width / image.width, imageArea.height / image.height);
  const width = image.width * scale;
  const height = image.height * scale;
  const x = imageArea.x + (imageArea.width - width) / 2;
  const y = imageArea.y + (imageArea.height - height) / 2;

  context.drawImage(image, x, y, width, height);

  const gradient = context.createLinearGradient(0, 0, 0, CANVAS_SIZE);
  gradient.addColorStop(0, "rgba(0,0,0,0.44)");
  gradient.addColorStop(0.28, "rgba(0,0,0,0.08)");
  gradient.addColorStop(0.64, "rgba(0,0,0,0.08)");
  gradient.addColorStop(1, "rgba(0,0,0,0.52)");
  context.fillStyle = gradient;
  context.fillRect(imageArea.x, imageArea.y, imageArea.width, imageArea.height);
}

function drawOverlay(context: CanvasRenderingContext2D, settings: MemeSettings) {
  const color = textColorMap[settings.textColor];
  const maxWidth = CANVAS_SIZE - FRAME * 2 - 96;
  const fontSize = settings.fontSize;

  drawMemeText(context, settings.topText, CANVAS_SIZE / 2, FRAME + 82, {
    color,
    fontSize,
    maxWidth,
    baseline: "top",
    shadow: settings.textShadow,
  });

  drawMemeText(
    context,
    settings.bottomText,
    CANVAS_SIZE / 2,
    CANVAS_SIZE - FRAME - 82,
    {
      color,
      fontSize,
      maxWidth,
      baseline: "bottom",
      shadow: settings.textShadow,
    },
  );

  if (settings.caption.trim()) {
    drawCaption(context, settings.caption);
  }

  if (settings.showBaseBadge) {
    drawBaseBadge(context);
  }

  if (settings.showBasedLabel) {
    drawBasedLabel(context);
  }
}

function drawMemeText(
  context: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options: {
    color: string;
    fontSize: number;
    maxWidth: number;
    baseline: "top" | "bottom";
    shadow: boolean;
  },
) {
  const cleanText = text.trim();
  if (!cleanText) {
    return;
  }

  context.font = `900 ${options.fontSize}px Arial, Helvetica, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "top";
  context.lineJoin = "round";

  const lines = wrapText(context, cleanText.toUpperCase(), options.maxWidth);
  const lineHeight = options.fontSize * 1.08;
  const blockHeight = lines.length * lineHeight;
  const startY = options.baseline === "top" ? y : y - blockHeight;
  const plateColor =
    options.color === "#050505" ? "rgba(255,255,255,0.62)" : "rgba(0,0,0,0.34)";

  context.fillStyle = plateColor;
  roundRect(
    context,
    x - options.maxWidth / 2 - 22,
    startY - 18,
    options.maxWidth + 44,
    blockHeight + 26,
    22,
  );
  context.fill();

  lines.forEach((line, index) => {
    const lineY = startY + index * lineHeight;

    if (options.shadow) {
      context.shadowColor = "rgba(0, 0, 0, 0.72)";
      context.shadowBlur = 18;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 8;
    } else {
      context.shadowColor = "transparent";
      context.shadowBlur = 0;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 0;
    }

    context.lineWidth = Math.max(12, options.fontSize * 0.12);
    context.strokeStyle = options.color === "#050505" ? "#ffffff" : "#050505";
    context.strokeText(line, x, lineY);
    context.fillStyle = options.color;
    context.fillText(line, x, lineY);
  });

  context.shadowColor = "transparent";
  context.shadowBlur = 0;
  context.shadowOffsetX = 0;
  context.shadowOffsetY = 0;
}

function drawCaption(context: CanvasRenderingContext2D, caption: string) {
  context.font = "700 34px Arial, Helvetica, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#ffffff";
  context.strokeStyle = INK;
  context.lineWidth = 6;
  const text = caption.trim();
  const x = CANVAS_SIZE / 2;
  const y = CANVAS_SIZE - FRAME - 34;
  context.fillStyle = "rgba(0,0,0,0.32)";
  roundRect(context, FRAME + 140, y - 28, CANVAS_SIZE - FRAME * 2 - 280, 56, 18);
  context.fill();
  context.fillStyle = "#ffffff";
  context.strokeText(text, x, y, CANVAS_SIZE - FRAME * 2 - 120);
  context.fillText(text, x, y, CANVAS_SIZE - FRAME * 2 - 120);
}

function drawBaseBadge(context: CanvasRenderingContext2D) {
  const width = 180;
  const height = 66;
  const x = CANVAS_SIZE - FRAME - width - 24;
  const y = FRAME + 28;

  context.fillStyle = BASE_BLUE;
  roundRect(context, x, y, width, height, 20);
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = "900 34px Arial, Helvetica, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("BASE", x + width / 2, y + height / 2 + 1);
}

function drawBasedLabel(context: CanvasRenderingContext2D) {
  const width = 258;
  const height = 58;
  const x = FRAME + 26;
  const y = CANVAS_SIZE - FRAME - height - 24;

  context.fillStyle = "rgba(255,255,255,0.92)";
  roundRect(context, x, y, width, height, 18);
  context.fill();
  context.fillStyle = BASE_BLUE;
  context.font = "800 28px Arial, Helvetica, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("Based Meme", x + width / 2, y + height / 2 + 1);
}

function wrapText(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";

  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (context.measureText(testLine).width <= maxWidth || !line) {
      line = testLine;
    } else {
      lines.push(line);
      line = word;
    }
  });

  if (line) {
    lines.push(line);
  }

  return lines;
}

function roundRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}
