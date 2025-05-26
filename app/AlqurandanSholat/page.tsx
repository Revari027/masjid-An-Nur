"use client";

import Link from "next/link";
import { Book, Clock } from "lucide-react";

const MenuQuranSholat = () => {
  return (
    <div className="min-h-screen bg-green-900 py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-center text-white mb-10">
        Menu Quran dan Sholat
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Card Alquran Online */}
        <Link
          href="/AlqurandanSholat/Alquran"
          className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 flex flex-col items-center text-center"
        >
          <Book className="w-12 h-12 text-green-700 mb-4" />
          <h2 className="text-xl font-semibold text-green-900 mb-2">
            Alquran Online
          </h2>
          <p className="text-gray-700">
            Baca dan pelajari Alquran di mana saja secara online.
          </p>
        </Link>

        {/* Card Jadwal Sholat */}
        <Link
          href="/AlqurandanSholat/JadwalSholat"
          className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 flex flex-col items-center text-center"
        >
          <Clock className="w-12 h-12 text-green-700 mb-4" />
          <h2 className="text-xl font-semibold text-green-900 mb-2">
            Jadwal Sholat
          </h2>
          <p className="text-gray-700">
            Lihat waktu sholat harian berdasarkan lokasi kamu.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default MenuQuranSholat;
