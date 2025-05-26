"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";

type JadwalSholatType = {
  date: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
};

const JadwalSholat = () => {
  const [jadwalBulanan, setJadwalBulanan] = useState<JadwalSholatType[]>([]);
  const [tanggal, setTanggal] = useState(new Date());
  const [lokasi, setLokasi] = useState("Jakarta");

  const today = new Date();

  const isToday = (dateStr: string) => {
    const tgl = new Date(dateStr);
    return (
      tgl.getDate() === today.getDate() &&
      tgl.getMonth() === today.getMonth() &&
      tgl.getFullYear() === today.getFullYear()
    );
  };

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const month = tanggal.getMonth() + 1;
        const year = tanggal.getFullYear();

        const response = await axios.get(
          "https://api.aladhan.com/v1/calendarByCity",
          {
            params: {
              city: lokasi,
              country: "Indonesia",
              method: 11,
              month,
              year,
            },
          },
        );

        const data = response.data.data.map((item: any) => ({
          date: item.date.gregorian.date.split("-").reverse().join("-"), // YYYY-MM-DD → DD-MM-YYYY
          Fajr: item.timings.Fajr,
          Dhuhr: item.timings.Dhuhr,
          Asr: item.timings.Asr,
          Maghrib: item.timings.Maghrib,
          Isha: item.timings.Isha,
        }));

        setJadwalBulanan(data);
      } catch (error) {
        console.error("Gagal mengambil jadwal sholat:", error);
      }
    };

    fetchJadwal();
  }, [tanggal, lokasi]);

  const handleNextMonth = () => {
    const next = new Date(tanggal);
    next.setMonth(tanggal.getMonth() + 1);
    setTanggal(next);
  };

  const handlePrevMonth = () => {
    const prev = new Date(tanggal);
    prev.setMonth(tanggal.getMonth() - 1);
    setTanggal(prev);
  };

  return (
    <div className="min-h-screen bg-green-900 py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6">
        Jadwal Sholat Online
      </h1>

      {/* Location Selector - Aligned to start */}
      <div className="flex justify-start mb-6">
        <div className="text-white">
          <label htmlFor="kota" className="mr-2">
            Pilih Kota:
          </label>
          <select
            id="kota"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="text-white bg-green-900 border-2 border-white px-3 py-1 rounded"
          >
            <option value="Jakarta">Jakarta</option>
            <option value="Bandung">Bandung</option>
            <option value="Surabaya">Surabaya</option>
            <option value="Yogyakarta">Yogyakarta</option>
            <option value="Medan">Medan</option>
            <option value="Makassar">Makassar</option>
          </select>
        </div>
      </div>

      {/* Month Navigation - Improved layout */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevMonth}
          className="bg-white text-green-900 px-3 py-1 rounded font-bold hover:bg-green-100 transition"
        >
          &larr;
        </button>

        <div className="text-white text-center mx-4">
          <p className="text-xl sm:text-2xl font-semibold">
            {tanggal.toLocaleString("id-ID", {
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>

        <button
          onClick={handleNextMonth}
          className="bg-white text-green-900 px-3 py-1 rounded font-bold hover:bg-green-100 transition"
        >
          &rarr;
        </button>
      </div>
      <p className="text-white font-medium mb-3">
        {" "}
        scroll ke bawah untuk melihat lebih lengkap.{" "}
        <b>
          Jadwal sholat yang ada pada hari ini akan di highlight dengan{" "}
        </b>{" "}
        <b className="text-yellow-300">warna kuning</b>
      </p>

      {/* Prayer Schedule Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-white border border-white text-sm sm:text-base">
          <thead className="bg-green-800">
            <tr>
              <th className="py-2 px-2 border">Tanggal</th>
              <th className="py-2 px-2 border">Subuh</th>
              <th className="py-2 px-2 border">Dzuhur</th>
              <th className="py-2 px-2 border">Ashar</th>
              <th className="py-2 px-2 border">Maghrib</th>
              <th className="py-2 px-2 border">Isya</th>
            </tr>
          </thead>
          <tbody>
            {jadwalBulanan.map((jadwal, index) => (
              <tr
                key={index}
                className={`${
                  isToday(jadwal.date)
                    ? "bg-yellow-500 text-black font-bold"
                    : "bg-green-700"
                } hover:bg-green-600 transition`}
              >
                <td className="py-2 px-2 border text-center">{jadwal.date}</td>
                <td className="py-2 px-2 border text-center">{jadwal.Fajr}</td>
                <td className="py-2 px-2 border text-center">{jadwal.Dhuhr}</td>
                <td className="py-2 px-2 border text-center">{jadwal.Asr}</td>
                <td className="py-2 px-2 border text-center">
                  {jadwal.Maghrib}
                </td>
                <td className="py-2 px-2 border text-center">{jadwal.Isha}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JadwalSholat;
