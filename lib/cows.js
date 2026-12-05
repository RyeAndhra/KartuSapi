export const cows = [
  {
    id: "CB-F1-9D-1E",
    name: "Im Am",
    breed: "Simental",
    gender: "Jantan",
    age: "2 Tahun",
    weight: "450 kg",
    owner: "Peternakan Sejahtera",
    lastVaccination: "2026-10-15",
    nextVaccination: "2027-04-15",
    vaccinations: [
      {
        name: "Vaksin PMK",
        date: "2026-10-15",
        status: "Sudah diberikan",
      },
    ],
  },
  {
    id: "BD-BB-9E-1E",
    name: "Friendly",
    breed: "Limousin",
    gender: "Jantan",
    age: "1 Tahun",
    weight: "320 kg",
    owner: "Peternakan Sejahtera",
    lastVaccination: null,
    nextVaccination: null,
    vaccinations: [],
  },
  {
    id: "EF-72-A9-C4",
    name: "Gane I",
    breed: "Brahman",
    gender: "Betina",
    age: "3 Tahun",
    weight: "380 kg",
    owner: "Peternakan Sejahtera",
    lastVaccination: "2026-06-15",
    nextVaccination: "2026-12-15",
    vaccinations: [
      {
        name: "Vaksin PMK",
        date: "2026-06-15",
        status: "Sudah diberikan",
      },
    ],

  },
];

export function getCowById(id) {
  return cows.find((cow) => cow.id === id);
}

export function searchCows(keyword) {
  const q = keyword.trim().toLowerCase();
  if (!q) return [];
  return cows.filter(
    (cow) =>
      cow.id.toLowerCase().includes(q) || cow.name.toLowerCase().includes(q)
  );
}

function todayInJakarta() {
  const ymd = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Jakarta",
  });
  return new Date(ymd);
}

export function getDaysUntilNext(cow) {
  if (!cow.nextVaccination) return null;
  const diff = new Date(cow.nextVaccination) - todayInJakarta();
  return Math.round(diff / 86400000);
}

export function getNextVaccinationNote(cow) {
  const days = getDaysUntilNext(cow);
  if (days === null) return null;
  if (days === 0) return "Hari ini";
  if (days > 0) return `${days} hari lagi`;
  return `Terlambat ${Math.abs(days)} hari`;
}


export function getVaccinationStatus(cow) {
  if (!cow.lastVaccination) return "not_vaccinated";

  const days = getDaysUntilNext(cow);

  if (days !== null && days < 0) return "overdue";
  if (days !== null && days <= 30) return "upcoming";

  return "vaccinated";
}

export const STATUS_CONFIG = {
  vaccinated: {
    label: "Sudah Divaksin",
    description: "Vaksinasi sapi ini masih berlaku.",
    panel: "bg-emerald-700 text-white",
    badge: "bg-emerald-100 text-emerald-800",
  },
  upcoming: {
    label: "Mendekati Jatuh Tempo",
    description: "Jadwal vaksinasi berikutnya sudah dekat. Segera persiapkan vaksinasi ulang.",
    panel: "bg-amber-400 text-amber-950",
    badge: "bg-amber-100 text-amber-900",
  },
  overdue: {
    label: "Jatuh Tempo",
    description: "Jadwal vaksinasi sudah lewat. Segera vaksinasi ulang.",
    panel: "bg-orange-600 text-white",
    badge: "bg-orange-100 text-orange-900",
  },
  not_vaccinated: {
    label: "Belum Divaksin",
    description: "Belum ada catatan vaksinasi untuk sapi ini.",
    panel: "bg-red-700 text-white",
    badge: "bg-red-100 text-red-800",
  },
};

export function formatDate(date) {
  if (!date) return null;
  return new Date(date).toLocaleDateString("id-ID", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}