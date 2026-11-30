import Link from "next/link";
import {
  searchCows,
  getVaccinationStatus,
  STATUS_CONFIG,
} from "@/lib/cows";
import { SearchIcon, TagIcon, ChevronRightIcon } from "@/components/icons";

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const raw = params?.q;
  const query = (Array.isArray(raw) ? raw[0] : raw ?? "").trim();
  const hasQuery = query.length > 0;
  const results = searchCows(query);

  return (
    <main className="min-h-screen bg-[#f2f5f0]">
      <header
        className={`bg-emerald-900 px-5 text-white ${
          hasQuery
            ? "pb-8 pt-6"
            : "flex min-h-screen flex-col justify-center pb-16"
        }`}
      >
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/10">
              <TagIcon className="size-5" />
            </span>
            <span className="text-lg font-bold tracking-tight">KartuSapi</span>
          </div>

          {!hasQuery && (
            <div className="mt-10">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight">
                Cek status vaksin sapi
              </h1>
              <p className="mt-2 text-base text-emerald-100/80">
                Cari dengan ID tag atau nama sapi.
              </p>
            </div>
          )}

          <form
            action="/"
            method="get"
            role="search"
            className={hasQuery ? "mt-5" : "mt-7"}
          >
            <label htmlFor="q" className="sr-only">
              Cari sapi
            </label>
            <div className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-lg focus-within:ring-4 focus-within:ring-emerald-400/50">
              <SearchIcon className="ml-2 size-5 shrink-0 text-gray-400" />
              <input
                id="q"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Contoh: XX-XX-XX-XX atau Bimo"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent py-2 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Cari
              </button>
            </div>
          </form>
        </div>
      </header>

      {hasQuery && (
        <section className="mx-auto max-w-md px-5 py-6">
          <p className="text-sm text-gray-600">
            {results.length > 0
              ? `${results.length} sapi ditemukan untuk “${query}”`
              : `Tidak ada sapi untuk “${query}”`}
          </p>

          {results.length > 0 ? (
            <ul className="mt-3 space-y-3">
              {results.map((cow) => {
                const status = getVaccinationStatus(cow);
                const ui = STATUS_CONFIG[status];

                return (
                  <li key={cow.id}>
                    <Link
                      href={`/cows/${cow.id}`}
                      className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 transition hover:ring-emerald-600/40 focus-visible:outline-2 focus-visible:outline-emerald-700"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-base font-bold text-gray-900">
                          {cow.name}
                        </p>
                        <p className="mt-0.5 text-sm text-gray-500">
                          <span className="font-mono text-xs">{cow.id}</span>
                          {" · "}
                          {cow.breed}
                        </p>
                        <span
                          className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${ui.badge}`}
                        >
                          {ui.label}
                        </span>
                      </div>
                      <ChevronRightIcon className="size-5 shrink-0 text-gray-400" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="mt-3 rounded-2xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
              Periksa kembali ID tag atau ejaan nama sapi.
            </div>
          )}
        </section>
      )}
    </main>
  );
}