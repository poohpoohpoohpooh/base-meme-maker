"use client";

type ExportButtonProps = {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  disabled: boolean;
  onError: (message: string) => void;
};

export function ExportButton({
  canvasRef,
  disabled,
  onError,
}: ExportButtonProps) {
  function handleDownload() {
    const canvas = canvasRef.current;

    if (!canvas) {
      onError("Preview is not ready yet. Try again in a moment.");
      return;
    }

    const link = document.createElement("a");
    link.download = "base-meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={disabled}
      className="min-h-16 w-full rounded-lg bg-[#0052ff] px-5 py-4 text-base font-black text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
    >
      Download PNG
    </button>
  );
}
