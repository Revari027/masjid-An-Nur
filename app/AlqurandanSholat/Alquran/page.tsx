"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Surah = {
  number: number;
  englishName: string;
  englishNameTranslation: string;
  name: string;
  numberOfAyahs: number;
  revelationType: string;
};

// Mapping manual nama dan arti surah dalam Bahasa Indonesia
const surahTranslations: Record<number, { name: string; translation: string }> =
  {
    1: { name: "Al-Fatihah", translation: "Pembukaan" },
    2: { name: "Al-Baqarah", translation: "Sapi Betina" },
    3: { name: "Ali 'Imran", translation: "Keluarga Imran" },
    4: { name: "An-Nisa", translation: "Wanita" },
    5: { name: "Al-Ma'idah", translation: "Hidangan" },
    6: { name: "Al-An'am", translation: "Binatang Ternak" },
    7: { name: "Al-A'raf", translation: "Tempat Tertinggi" },
    8: { name: "Al-Anfal", translation: "Rampasan Perang" },
    9: { name: "At-Taubah", translation: "Pengampunan" },
    10: { name: "Yunus", translation: "Nabi Yunus" },
    11: { name: "Hud", translation: "Nabi Hud" },
    12: { name: "Yusuf", translation: "Nabi Yusuf" },
    13: { name: "Ar-Ra'd", translation: "Guruh" },
    14: { name: "Ibrahim", translation: "Nabi Ibrahim" },
    15: { name: "Al-Hijr", translation: "Bukit Al-Hijr" },
    16: { name: "An-Nahl", translation: "Lebah" },
    17: { name: "Al-Isra", translation: "Perjalanan Malam" },
    18: { name: "Al-Kahfi", translation: "Gua" },
    19: { name: "Maryam", translation: "Maryam" },
    20: { name: "Thaha", translation: "Thaha" },
    21: { name: "Al-Anbiya", translation: "Para Nabi" },
    22: { name: "Al-Hajj", translation: "Haji" },
    23: { name: "Al-Mu'minun", translation: "Orang-Orang Mukmin" },
    24: { name: "An-Nur", translation: "Cahaya" },
    25: { name: "Al-Furqan", translation: "Pembeda" },
    26: { name: "Asy-Syu'ara", translation: "Para Penyair" },
    27: { name: "An-Naml", translation: "Semut" },
    28: { name: "Al-Qasas", translation: "Kisah-Kisah" },
    29: { name: "Al-Ankabut", translation: "Laba-Laba" },
    30: { name: "Ar-Rum", translation: "Bangsa Romawi" },
    31: { name: "Luqman", translation: "Luqman" },
    32: { name: "As-Sajdah", translation: "Sujud" },
    33: { name: "Al-Ahzab", translation: "Golongan-Golongan" },
    34: { name: "Saba", translation: "Saba" },
    35: { name: "Fatir", translation: "Pencipta" },
    36: { name: "Yasin", translation: "Yasin" },
    37: { name: "As-Saffat", translation: "Barisan" },
    38: { name: "Sad", translation: "Sad" },
    39: { name: "Az-Zumar", translation: "Rombongan-Rombongan" },
    40: { name: "Ghafir", translation: "Pengampun" },
    41: { name: "Fussilat", translation: "Yang Diperjelas" },
    42: { name: "Asy-Syura", translation: "Musyawarah" },
    43: { name: "Az-Zukhruf", translation: "Perhiasan" },
    44: { name: "Ad-Dukhan", translation: "Asap" },
    45: { name: "Al-Jathiyah", translation: "Berlutut" },
    46: { name: "Al-Ahqaf", translation: "Bukit Pasir" },
    47: { name: "Muhammad", translation: "Nabi Muhammad" },
    48: { name: "Al-Fath", translation: "Kemenangan" },
    49: { name: "Al-Hujurat", translation: "Kamar-Kamar" },
    50: { name: "Qaf", translation: "Qaf" },
    51: { name: "Ad-Dhariyat", translation: "Malaikat-Malaikat yang Meniup" },
    52: { name: "At-Tur", translation: "Bukit" },
    53: { name: "An-Najm", translation: "Bintang" },
    54: { name: "Al-Qamar", translation: "Bulan" },
    55: { name: "Ar-Rahman", translation: "Yang Maha Pemurah" },
    56: { name: "Al-Waqi'ah", translation: "Hari Kiamat" },
    57: { name: "Al-Hadid", translation: "Besi" },
    58: { name: "Al-Mujadalah", translation: "Perdebatan" },
    59: { name: "Al-Hasyr", translation: "Pengusiran" },
    60: { name: "Al-Mumtahanah", translation: "Wanita yang Diuji" },
    61: { name: "As-Saff", translation: "Barisan" },
    62: { name: "Al-Jumu'ah", translation: "Hari Jumat" },
    63: { name: "Al-Munafiqun", translation: "Orang-Orang Munafik" },
    64: { name: "At-Taghabun", translation: "Hari Dinampakkan Kesalahan" },
    65: { name: "At-Talaq", translation: "Talak" },
    66: { name: "At-Tahrim", translation: "Pengharaman" },
    67: { name: "Al-Mulk", translation: "Kerajaan" },
    68: { name: "Al-Qalam", translation: "Pena" },
    69: { name: "Al-Haqqah", translation: "Hari Kiamat" },
    70: { name: "Al-Ma'arij", translation: "Tempat Naik" },
    71: { name: "Nuh", translation: "Nabi Nuh" },
    72: { name: "Al-Jinn", translation: "Jin" },
    73: { name: "Al-Muzzammil", translation: "Yang Berselimut" },
    74: { name: "Al-Muddathir", translation: "Yang Berkemul" },
    75: { name: "Al-Qiyamah", translation: "Hari Kiamat" },
    76: { name: "Al-Insan", translation: "Manusia" },
    77: { name: "Al-Mursalat", translation: "Malaikat-Malaikat yang Diutus" },
    78: { name: "An-Naba", translation: "Berita Besar" },
    79: { name: "An-Nazi'at", translation: "Malaikat yang Mencabut" },
    80: { name: "'Abasa", translation: "Bermuka Masam" },
    81: { name: "At-Takwir", translation: "Menggulung" },
    82: { name: "Al-Infitar", translation: "Terbelah" },
    83: { name: "Al-Mutaffifin", translation: "Orang-Orang Curang" },
    84: { name: "Al-Inshiqaq", translation: "Terbelah" },
    85: { name: "Al-Buruj", translation: "Gugusan Bintang" },
    86: { name: "At-Tariq", translation: "Yang Datang di Malam Hari" },
    87: { name: "Al-A'la", translation: "Yang Maha Tinggi" },
    88: { name: "Al-Ghashiyah", translation: "Hari Kiamat" },
    89: { name: "Al-Fajr", translation: "Fajar" },
    90: { name: "Al-Balad", translation: "Negeri" },
    91: { name: "Ash-Shams", translation: "Matahari" },
    92: { name: "Al-Lail", translation: "Malam" },
    93: { name: "Ad-Duha", translation: "Waktu Matahari Sepenggalah Naik" },
    94: { name: "Ash-Sharh", translation: "Melapangkan" },
    95: { name: "At-Tin", translation: "Buah Ara" },
    96: { name: "Al-'Alaq", translation: "Segumpal Darah" },
    97: { name: "Al-Qadr", translation: "Kemuliaan" },
    98: { name: "Al-Bayyinah", translation: "Bukti Nyata" },
    99: { name: "Az-Zalzalah", translation: "Guncangan" },
    100: { name: "Al-'Adiyat", translation: "Kuda yang Berlari Kencang" },
    101: { name: "Al-Qari'ah", translation: "Hari Kiamat" },
    102: { name: "At-Takathur", translation: "Berlomba-lomba" },
    103: { name: "Al-Asr", translation: "Waktu" },
    104: { name: "Al-Humazah", translation: "Pengumpat" },
    105: { name: "Al-Fil", translation: "Gajah" },
    106: { name: "Quraisy", translation: "Quraisy" },
    107: { name: "Al-Ma'un", translation: "Bantuan Kecil" },
    108: { name: "Al-Kautsar", translation: "nikmat yang berlimpah" },
    109: { name: "An-Kafirun", translation: "Orang-Orang Kafir" },
    110: { name: "Al-Nasr", translation: "Pertolongan" },
    111: { name: "Al-lahab", translation: "Lahab" },
    112: { name: "Al-Ikhlas", translation: "Keihlasan" },
    113: { name: "Al-Falaq", translation: "Waktu Subuh" }, // Seharusnya di sini
    114: { name: "An-Nas", translation: "Manusia" }, // Bukan duplikat
  };

export default function AlquranPage() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    async function fetchSurahs() {
      const res = await fetch("https://api.alquran.cloud/v1/surah");
      const data = await res.json();
      setSurahs(data.data);
    }

    fetchSurahs();
  }, []);

  const filteredSurahs = surahs.filter((surah) =>
    surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleSurahClick = (number: number) => {
    setIsLoading(true);
    setTimeout(() => {
      router.push(`/AlqurandanSholat/Alquran/${number}`);
    }, 800); // Biar kelihatan efek loading-nya
  };

  return (
    <div className="w-full mx-auto p-4 bg-green-900 text-white relative">
      <h1 className="text-2xl font-bold mb-4">Daftar Surah Al-Qur'an</h1>

      <input
        type="text"
        placeholder="Cari Surah..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border p-2 rounded w-full mb-4 text-green-900"
      />

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <thead className="bg-green-900 text-white">
            <tr>
              <th className="py-2 px-4 text-left">No.</th>
              <th className="py-2 px-4 text-left">Nama Surah</th>
              <th className="py-2 px-4 text-left">Arti</th>
            </tr>
          </thead>
          <tbody>
            {filteredSurahs.map((surah, index) => {
              const translated = surahTranslations[surah.number] || {
                name: surah.englishName,
                translation: surah.englishNameTranslation,
              };
              const bgColor =
                index % 2 === 0
                  ? "bg-white text-green-900"
                  : "bg-green-900 text-white";

              return (
                <tr
                  key={surah.number}
                  className={`${bgColor} cursor-pointer transition hover:scale-[1.01]`}
                  onClick={() => handleSurahClick(surah.number)}
                >
                  <td className="py-2 px-4">{surah.number}</td>
                  <td className="py-2 px-4 font-bold">{translated.name}</td>
                  <td className="py-2 px-4">{translated.translation}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 md:p-6 rounded-xl shadow-lg text-center animate-pulse text-green-900 w-11/12 max-w-xs md:max-w-md">
            <svg
              className="animate-spin h-6 w-6 md:h-8 md:w-8 mx-auto mb-3 text-green-900"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
            <p className="text-sm md:text-lg font-semibold">Mohon tunggu...</p>
            <p className="text-xs md:text-base">Al-Qur'an sedang dimuat</p>
          </div>
        </div>
      )}
    </div>
  );
}
