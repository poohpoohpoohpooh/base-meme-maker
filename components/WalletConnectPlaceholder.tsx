export function WalletConnectPlaceholder() {
  return (
    <section className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-950">Wallet</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            A wallet-ready area for future Base App features.
          </p>
        </div>
        <button
          type="button"
          disabled
          className="min-h-14 rounded-lg bg-[#0052ff] px-5 py-4 text-base font-bold text-white shadow-sm opacity-80"
        >
          Connect Wallet
        </button>
      </div>
    </section>
  );
}
