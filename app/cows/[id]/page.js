import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCowById,
  getVaccinationStatus,
  getNextVaccinationNote,
  formatDate,
  STATUS_CONFIG,
} from "@/lib/cows";
import { ArrowLeftIcon, CheckIcon, StatusIcon, TagIcon } from "@/components/icons";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const cow = getCowById(id);

  return {
    title: cow ? `${cow.name} (${cow.id})` : "Sapi tidak ditemukan",
  };
}

export default async function CowPage({ params }) {
  const { id } = await params;
  const cow = getCowById(id);

  if (!cow) {
    notFound();
  }

  const status = getVaccinationStatus(cow);
  const ui = STATUS_CONFIG[status];
  const nextNote = getNextVaccinationNote(cow);

  const details = [
    { label: "Ras", value: cow.breed },
    { label: "Jenis kelamin", value: cow.gender },
    { label: "Umur", value: cow.age },
    { label: "Berat", value: cow.weight },
  ];

  return (
    <main className="min-h-screen bg-[#f2f5f0] pb-10">
      <header className="bg-emerald-900 px-5 pb-20 pt-6 text-white">
        <div className="mx-auto max-w-md">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-1.5 rounded-lg text-sm font-medium text-emerald-100 transition hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <ArrowLeftIcon className="size-4" />
              Cari sapi lain
            </Link>

            <span className="flex items-center gap-1.5 text-sm font-bold">
              <TagIcon className="size-4" />
              KartuSapi
            </span>
          </div>

          <h1 className="mt-8 text-4xl font-extrabold tracking-tight">
            {cow.name}
          </h1>
          <p className="mt-1 text-emerald-100/80">
            {cow.breed} · {cow.gender} · {cow.age}
          </p>
          <p className="mt-3 inline-block rounded-md bg-white/10 px-2.5 py-1 font-mono text-sm">
            {cow.id}
          </p>
        </div>
      </header>

      <div className="mx-auto -mt-12 max-w-md space-y-4 px-5">
        {/* Status Vaksinasi */}
        <section
          aria-labelledby="status-heading"
          className={`rounded-3xl p-5 shadow-lg ${ui.panel}`}
        >
          <h2 id="status-heading" className="sr-only">
            Status Vaksinasi
          </h2>

          <div className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-black/10">
              <StatusIcon status={status} className="size-6" />
            </span>
            <div>
              <p className="text-xl font-extrabold leading-tight">{ui.label}</p>
              <p className="mt-0.5 text-sm opacity-90">{ui.description}</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-black/10 p-3">
              <p className="text-xs opacity-80">Vaksinasi terakhir</p>
              <p className="mt-1 text-sm font-bold">
                {formatDate(cow.lastVaccination) || "Belum ada"}
              </p>
            </div>

            <div className="rounded-2xl bg-black/10 p-3">
              <p className="text-xs opacity-80">Vaksinasi berikutnya</p>
              <p className="mt-1 text-sm font-bold">
                {formatDate(cow.nextVaccination) || "Belum dijadwalkan"}
              </p>
              {nextNote && (
                <p className="mt-0.5 text-xs font-semibold opacity-90">
                  {nextNote}
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <h2 className="text-base font-bold text-gray-900">Data sapi</h2>

          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4">
            {details.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-gray-500">{item.label}</dt>
                <dd className="mt-0.5 text-sm font-semibold text-gray-900">
                  {item.value}
                </dd>
              </div>
            ))}

            {cow.owner && (
              <div className="col-span-2 border-t border-gray-100 pt-4">
                <dt className="text-xs text-gray-500">Pemilik</dt>
                <dd className="mt-0.5 text-sm font-semibold text-gray-900">
                  {cow.owner}
                </dd>
              </div>
            )}
          </dl>
        </section>

        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <h2 className="text-base font-bold text-gray-900">
            Riwayat vaksinasi
          </h2>

          {cow.vaccinations.length > 0 ? (
            <ol className="mt-4 space-y-4">
              {cow.vaccinations.map((vaccine, index) => (
                <li
                  key={`${vaccine.name}-${vaccine.date}-${index}`}
                  className="flex gap-3"
                >
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckIcon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {vaccine.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDate(vaccine.date)} · {vaccine.status}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500">
              Belum ada riwayat vaksinasi.
            </div>
          )}
        </section>

        <footer className="pt-2 text-center text-xs text-gray-400">
          KartuSapi Prototype | Product Development
        </footer>
      </div>
    </main>
  );
}