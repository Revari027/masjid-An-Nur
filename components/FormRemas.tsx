"use client";
import { useState } from "react";
import Image from "next/image";

const FormRemas = () => {
  const [formData, setFormData] = useState({
    nama: "",
    tglLahir: "",
    alamat: "",
    alasan: "",
  });

  const [showDesc, setShowDesc] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { nama, tglLahir, alamat, alasan } = formData;
    const message = `Assalamu'alaikum, saya ingin mendaftar REMAS dengan data sebagai berikut:\n\nNama: ${nama}\nTanggal Lahir: ${tglLahir}\nAlamat: ${alamat}\nAlasan ingin masuk: ${alasan}`;
    const whatsappUrl = `https://wa.me/62895363812328?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-white p-4 lg:p-10">
      <div className="bg-white border border-green-900 shadow-lg rounded-lg w-full">
        <h2 className="text-2xl sm:text-3xl font-bold text-green-900 text-center py-6">
          Formulir Pendaftaran REMAS
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-4 sm:px-6 lg:px-24 pb-10">
          {/* Formulir */}
          <div>
            <form onSubmit={handleSubmit}>
              <div className="mb-4 text-black">
                <label className="block text-sm font-medium text-green-900 mb-1">
                  Nama:
                </label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-green-900 rounded focus:outline-none focus:ring-2 focus:ring-green-700"
                  placeholder="Masukkan nama lengkap"
                  required
                />
              </div>
              <div className="mb-4 text-black">
                <label className="block text-sm font-medium text-green-900 mb-1">
                  Tanggal Lahir:
                </label>
                <input
                  type="date"
                  name="tglLahir"
                  value={formData.tglLahir}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-green-900 rounded focus:outline-none focus:ring-2 focus:ring-green-700"
                  required
                />
              </div>
              <div className="mb-4 text-black">
                <label className="block text-sm font-medium text-green-900 mb-1">
                  Alamat:
                </label>
                <input
                  type="text"
                  name="alamat"
                  value={formData.alamat}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-green-900 rounded focus:outline-none focus:ring-2 focus:ring-green-700"
                  placeholder="Masukkan alamat rumah"
                  required
                />
              </div>
              <div className="mb-6 text-black">
                <label className="block text-sm font-medium text-green-900 mb-1">
                  Alasan ingin masuk REMAS:
                </label>
                <textarea
                  name="alasan"
                  value={formData.alasan}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-green-900 rounded focus:outline-none focus:ring-2 focus:ring-green-700"
                  rows={4}
                  placeholder="Ceritakan alasan kamu"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-900 text-white py-2 rounded hover:bg-green-800 transition duration-200"
              >
                Kirim Formulir
              </button>

              {/* Deskripsi di PC dan Toggle di Mobile */}
              <div className="mt-6 text-sm text-gray-700">
                {/* Tombol toggle untuk mobile */}
                <div className="lg:hidden mb-4">
                  <button
                    type="button"
                    onClick={() => setShowDesc(!showDesc)}
                    className="text-green-900 underline focus:outline-none text-lg font-semibold"
                  >
                    {showDesc
                      ? "Sembunyikan Deskripsi"
                      : "Tampilkan Deskripsi Form"}
                  </button>
                </div>

                {/* Deskripsi (hidden di mobile kecuali toggle aktif) */}
                <div
                  className={`transition-all duration-300 ease-in-out ${showDesc ? "block" : "hidden"} lg:block`}
                >
                  <h2 className="text-lg text-black text-semibold">
                    {" "}
                    Deskripsi form
                  </h2>
                  <p className=" text-md md:text-lg text-gray-700 ">
                    Formulir ini akan diterima langsung oleh pengurus Remaja
                    Masjid dan diteruskan ke WhatsApp yang terhubung secara
                    otomatis. Jika kamu memiliki pertanyaan lebih lanjut, kamu
                    dapat membaca informasi yang tersedia di website ini atau
                    langsung menghubungi ketua remaja masjid melalui kontak yang
                    tertera pada formulir ini.
                  </p>
                </div>
              </div>
            </form>
          </div>

          {/* Gambar */}
          <div className="flex items-center justify-center">
            <Image
              src="/assets/FormRemaja.png"
              alt="Form Remaja"
              width={500}
              height={500}
              className="rounded-lg object-contain max-w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormRemas;
