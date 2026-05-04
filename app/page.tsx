import { MemeEditor } from "@/components/meme/MemeEditor";

export default function Home() {
  return (
    <main className="min-h-dvh overflow-x-hidden bg-[#f7faff]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-8 pt-4 sm:px-6 sm:pb-10 lg:px-8">
        <header className="overflow-hidden rounded-lg bg-[#0052ff] text-white shadow-sm">
          <div className="grid gap-6 px-5 py-6 sm:px-7 sm:py-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-end">
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-normal text-blue-100">
                Base community tool
              </p>
              <h1 className="mt-2 max-w-2xl text-4xl font-black tracking-normal text-white sm:text-5xl">
                Base Meme Maker
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-blue-50">
                Turn any image into a clean Base-styled meme. Add your text,
                keep the badge on if it fits, and export a share-ready PNG.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-white/20 bg-white/10 px-3 py-3">
                <div className="text-lg font-black">1</div>
                <div className="text-xs font-semibold text-blue-50">Upload</div>
              </div>
              <div className="rounded-lg border border-white/20 bg-white/10 px-3 py-3">
                <div className="text-lg font-black">2</div>
                <div className="text-xs font-semibold text-blue-50">Edit</div>
              </div>
              <div className="rounded-lg border border-white/20 bg-white/10 px-3 py-3">
                <div className="text-lg font-black">3</div>
                <div className="text-xs font-semibold text-blue-50">Share</div>
              </div>
            </div>
          </div>
        </header>

        <MemeEditor />
      </div>
    </main>
  );
}
