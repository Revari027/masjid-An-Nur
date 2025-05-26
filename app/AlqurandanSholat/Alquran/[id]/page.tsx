"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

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

  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/surah/${id}/ar.alafasy`)
      .then((res) => res.json())
      .then((data) => {
        setSurahArab(data.data);
      });

    fetch(`https://api.alquran.cloud/v1/surah/${id}/id.indonesian`)
      .then((res) => res.json())
      .then((data) => {
        setSurahIndo(data.data);
      });
  }, [id]);

  if (!surahArab || !surahIndo)
    return <div className="p-4">Memuat surah...</div>;

  return (
    <div className="p-4 bg-white">
      <h1 className="text-2xl font-bold mb-2 text-black">
        {surahArab.englishName} ({surahArab.name})
      </h1>
      <p className="text-black mb-4">
        {surahArab.englishNameTranslation} | {surahArab.revelationType} |{" "}
        {surahArab.numberOfAyahs} ayat
      </p>

      <div className="space-y-6">
        {surahArab.ayahs.map((ayahArab, index) => (
          <div key={ayahArab.numberInSurah} className="border-b pb-4">
            <p className="text-right text-xl font-arabic text-black">
              {ayahArab.text}{" "}
              <span className="text-sm text-gray-500">
                ({ayahArab.numberInSurah})
              </span>
            </p>
            <p className="text-left text-lg italic text-gray-700">
              {surahIndo.ayahs[index]?.text || ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SurahDetailPage;
