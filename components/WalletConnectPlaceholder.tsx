"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";

function formatAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function WalletConnectPlaceholder() {
  const { address, isConnected, status } = useAccount();
  const { connect, connectors, error, isPending } = useConnect();
  const { disconnect } = useDisconnect();
  const baseAccountConnector =
    connectors.find((connector) => connector.id === "baseAccount") ??
    connectors[0];

  function handleConnect() {
    if (baseAccountConnector) {
      connect({ connector: baseAccountConnector });
    }
  }

  return (
    <section className="rounded-lg border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-slate-950">
            Base Account
          </h2>
          {isConnected && address ? (
            <p className="mt-1 truncate text-sm leading-6 text-slate-600">
              Connected as{" "}
              <span className="font-semibold text-slate-950">
                {formatAddress(address)}
              </span>
            </p>
          ) : (
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Connect your Base Account when you want identity in the app. Meme
              creation still works without connecting.
            </p>
          )}
        </div>

        {isConnected ? (
          <button
            type="button"
            onClick={() => disconnect()}
            className="min-h-14 rounded-lg border border-blue-200 bg-white px-5 py-4 text-base font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Disconnect
          </button>
        ) : (
          <button
            type="button"
            onClick={handleConnect}
            disabled={!baseAccountConnector || isPending}
            className="min-h-14 rounded-lg bg-[#0052ff] px-5 py-4 text-base font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
          >
            {isPending || status === "connecting"
              ? "Connecting..."
              : "Connect Base Account"}
          </button>
        )}
      </div>

      {error ? (
        <p role="alert" className="mt-3 text-sm font-medium text-red-600">
          {error.message}
        </p>
      ) : null}
    </section>
  );
}
