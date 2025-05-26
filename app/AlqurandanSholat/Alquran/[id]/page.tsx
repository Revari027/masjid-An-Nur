"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Swal from "sweetalert2";

type Ayah = {
  numberInSurah: number;
  text: string;
};

type SurahDetail = {
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: string;
  ayahs: Ayah[];
};

const SurahDetailPage = () => {
  const params = useParams();
  const id = params.id as string;

  const [surahArab, setSurahArab] = useState<SurahDetail | null>(null);
  const [surahIndo, setSurahIndo] = useState<SurahDetail | null>(null);
  const [searchAyah, setSearchAyah] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [highlightedAyah, setHighlightedAyah] = useState<number | null>(null);

  useEffect(() => {
    // Fetch data ayat bahasa Arab
    fetch(`https://api.alquran.cloud/v1/surah/${id}/ar.alafasy`)
      .then((res) => res.json())
      .then((data) => {
        setSurahArab(data.data);
      });

    // Fetch data ayat bahasa Indonesia
    fetch(`https://api.alquran.cloud/v1/surah/${id}/id.indonesian`)
      .then((res) => res.json())
      .then((data) => {
        setSurahIndo(data.data);
      });
  }, [id]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ayahNumber = parseInt(searchAyah, 10);

    if (
      isNaN(ayahNumber) ||
      ayahNumber < 1 ||
      ayahNumber > (surahArab?.numberOfAyahs || 0)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Ayat tidak valid",
        text: `Ayat yang kamu masukkan melebihi jumlah ayat dalam surat ini (${surahArab?.numberOfAyahs} ayat).`,
        confirmButtonColor: "rgb(4, 108, 78)",
      });
      return;
    }

    const target = document.getElementById(`ayah-${searchAyah}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setHighlightedAyah(ayahNumber);

      // Hilangkan highlight setelah 2.5 detik dengan delay animasi fade
      setTimeout(() => {
        setHighlightedAyah(null);
      }, 2500);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!surahArab || !surahIndo)
    return <div className="p-4 text-center text-gray-600">Memuat surah...</div>;

  return (
    <>
      <style>{`
       .highlight-ayah {
          background-color: #d1fae5; /* hijau muda */
          transition: background-color 1.0s ease-out, opacity 1.0s ease-out;
          opacity: 1;
        }
        .highlight-ayah.fade-out {
          background-color: transparent;
          opacity: 0;
        }
      `}</style>

      <div className="p-4 bg-white min-h-screen w-full mx-auto max-w-full relative">
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center mb-4 text-green-700 hover:text-green-900 focus:outline-none"
          aria-label="Kembali"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 sm:h-7 sm:w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span className="ml-2 text-sm sm:text-base font-medium">Kembali</span>
        </button>

        {/* Judul Surah */}
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-black text-center">
          {surahArab.englishName} ({surahArab.name})
        </h1>
        <p className="text-black mb-6 text-center text-sm md:text-base">
          {surahArab.englishNameTranslation} | {surahArab.revelationType} |{" "}
          {surahArab.numberOfAyahs} ayat
        </p>

        {/* Input Cari Ayat */}
        <form
          onSubmit={handleSearchSubmit}
          className="mb-6 flex w-full gap-2 items-center justify-center"
        >
          <input
            type="number"
            placeholder="Masukkan nomor ayat"
            value={searchAyah}
            onChange={(e) => setSearchAyah(e.target.value)}
            className="border rounded px-3 py-2 text-black w-3/4"
          />
          <button
            type="submit"
            className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 w-1/4 sm:w-auto"
          >
            Cari
          </button>
        </form>

        {/* Daftar Ayat */}
        <div className="space-y-6">
          {surahArab.ayahs.map((ayahArab, index) => {
            const isHighlighted = highlightedAyah === ayahArab.numberInSurah;

            return (
              <div
                key={ayahArab.numberInSurah}
                id={`ayah-${ayahArab.numberInSurah}`}
                className={`border-b pb-6 scroll-mt-24 transition-colors ${
                  isHighlighted ? "highlight-ayah" : ""
                }`}
              >
                <p className="text-right text-xl md:text-2xl font-bold font-arabic text-black leading-[2.5rem] tracking-wide">
                  {ayahArab.text}{" "}
                  <span className="text-sm text-gray-500">
                    ({ayahArab.numberInSurah})
                  </span>
                </p>
                <p className="text-left text-base md:text-lg italic text-gray-700 mt-1">
                  {surahIndo.ayahs[index]?.text || ""}
                </p>
              </div>
            );
          })}
        </div>

        {/* Back to Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="fixed bottom-6 right-6 bg-green-700 hover:bg-green-800 text-white p-3 rounded-full shadow-lg flex items-center justify-center transition-opacity duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>
        )}
      </div>
    </>
  );
};

export default SurahDetailPage;
