import Link from "next/link";
import { SearchIcon, TagIcon } from "@/components/icons";

export default function CowNotFound() {
  return (
    <main className="min-h-screen bg-[#f2f5f0]">
      <header className="bg-emerald-900 px-5 pb-20 pt-6 text-white">
        <div className="mx-auto max-w-md">
          <span className="flex items-center gap-2 text-lg font-bold">
            <span className="flex size-9 items-center justify-center rounded-xl bg-white/10">
              <TagIcon className="size-5" />
            </span>
            KartuSapi
          </span>
        </div>
      </header>

      <div className="mx-auto -mt-12 max-w-md px-5">
        <section className="rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5">
          <h1 className="text-xl font-extrabold text-gray-900">
            Sapi tidak ditemukan
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-600">
            ID pada tag ini belum terdaftar di sistem. Coba scan ulang, atau
            hubungi petugas jika tag baru dipasang.
          </p>

          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            <SearchIcon className="size-4" />
            Cari sapi
          </Link>
        </section>
      </div>
    </main>
  );
}