"use client";

import React, { useEffect } from "react";
import {
  BellIcon,
  CalendarDaysIcon,
  DocumentChartBarIcon,
} from "@heroicons/react/24/outline";
import AOS from "aos";
import "aos/dist/aos.css";

const HeroSection = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-green-900 to-emerald-800 text-white overflow-hidden">
      {/* Overlay Gelap */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Gambar Latar: Masjid */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582973541894-5bb9bb58e2a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
        }}
      ></div>

      {/* Konten Utama */}
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Kiri: Informasi */}
          <div className="w-full md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Dekatkan Diri
              <br />
              Dengan Masjid
              <br />
              Secara Digital
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Kanal Informasi Digital Masjid An-Nur untuk jadwal sholat, info
              kajian, dan pengelolaan kegiatan keumatan.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href="#"
                className="bg-white text-green-900 font-semibold px-8 py-3 rounded-full hover:bg-green-100 transition duration-300 text-center"
              >
                Baca Lebih Lanjut
              </a>
              <a
                href="#"
                className="border-2 border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white hover:text-green-900 transition duration-300 text-center"
              >
                Lihat Jadwal Sholat
              </a>
            </div>
          </div>

          {/* Kanan: Layanan Masjid */}
          <div className="w-full md:w-1/2 md:pl-12" data-aos="fade-left">
            <div className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg rounded-xl p-8 shadow-2xl">
              <h2 className="text-2xl font-semibold mb-6">
                Layanan Informasi Digital Masjid An-Nur
              </h2>
              <ul className="space-y-4 font-medium">
                <li className="flex items-center">
                  <BellIcon className="w-6 h-6 mr-3 text-yellow-400" />
                  <span>Notifikasi Waktu Sholat Real-time</span>
                </li>
                <li className="flex items-center">
                  <CalendarDaysIcon className="w-6 h-6 mr-3 text-green-400" />
                  <span>Manajemen Kegiatan dan Kajian</span>
                </li>
                <li className="flex items-center">
                  <DocumentChartBarIcon className="w-6 h-6 mr-3 text-blue-400" />
                  <span>Informasi Kegiatan Ibadah Masjid</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Elemen Dekoratif */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
