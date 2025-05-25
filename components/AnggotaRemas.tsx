"use client";

import { useEffect, useState } from "react";

const members = [
  {
    uid: 1,
    id: "Ketua Remaja Masjid",
    name: "Achmad Fauzan",
    quote:
      "Sesungguhnya Allah tidak mengubah keadaan suatu kaum sebelum mereka mengubah keadaan diri mereka sendiri.",
  },
  {
    uid: 2,
    id: "Wakil Ketua Remaja Masjid",
    name: "Akmal Arba Atitra",
    quote: "Berbuat baiklah, maka kebaikan itu akan kembali kepadamu.",
  },
  {
    uid: 3,
    id: "Sekretaris 1",
    name: "Alghifari Ramadhan",
    quote:
      "Barang siapa menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan ke surga.",
  },
  {
    uid: 4,
    id: "Sekretaris 2",
    name: "Zahra Dwi Khairina",
    quote: "Keimanan adalah kekuatan sejati dalam menghadapi ujian kehidupan.",
  },
  {
    uid: 5,
    id: "Bendahara 1",
    name: "Khaifa Adha Mukhlis",
    quote: "Berdoalah kepada Allah dengan hati yang tulus dan penuh harap.",
  },
  {
    uid: 6,
    id: "Bendahara 2",
    name: "Fitri Amalia Rizky",
    quote: "Kesabaran adalah kunci keberhasilan yang utama.",
  },
  {
    uid: 7,
    id: "Kadiv Dakwah & Pendidikan",
    name: "Revario Sayiddina Al Habsy",
    quote: "Jadilah cahaya di tengah kegelapan dunia.",
  },
  {
    uid: 8,
    id: "Div Pendidikan & Dakwah",
    name: "Nanda Fazriyah",
    quote: "Hidup adalah ladang amal, manfaatkan sebaik mungkin.",
  },
  {
    uid: 9,
    id: "Div Pendidikan & Dakwah",
    name: "Rani Indi Putri",
    quote: "Bersyukurlah dalam setiap keadaan, maka hati akan selalu tenang.",
  },
  {
    uid: 10,
    id: "Kadiv Humas",
    name: "Ghifran Al Azzam",
    quote: "Sampaikanlah dakwah dengan hikmah dan kelembutan.",
  },
  {
    uid: 11,
    id: "Div Humas",
    name: "Muhammad Rico Cahya Putra",
    quote:
      "Tegakkan shalatmu dan janganlah kamu termasuk orang-orang yang merugi.",
  },
  {
    uid: 12,
    id: "Div Humas",
    name: "Misbah'hul Anwar Putra",
    quote: "Janganlah putus asa dari rahmat Allah.",
  },
  {
    uid: 13,
    id: "Kadiv Olahraga & Kesenian",
    name: "Sulton Maulana Abdul Fatir",
    quote: "Hidup ini singkat, gunakan waktu untuk beribadah.",
  },
  {
    uid: 14,
    id: "Div Olahraga & Kesenian",
    name: "Muhamad Adrian Ramadhan Putra",
    quote: "Berbaik sangkalah kepada sesama muslim.",
  },
  {
    uid: 15,
    id: "Kadiv Pemberdayaan Perempuan",
    name: "Fika",
    quote: "Jangan takut melangkah selama niatmu benar.",
  },
  {
    uid: 16,
    id: "Div Pemberdayaan Perempuan",
    name: "Amah",
    quote: "Ilmu tanpa amal adalah kesia-siaan.",
  },
  {
    uid: 17,
    id: "Div Pemberdayaan Perempuan",
    name: "Yuli",
    quote: "Sedekah adalah cara memperkaya hati.",
  },
  {
    uid: 18,
    id: "Kadiv Sosial & Kemasyarakatan",
    name: "Rani",
    quote: "Hidup ini ujian, jadikan sabar sebagai perisai.",
  },
  {
    uid: 19,
    id: "Div Sosial & Kemasyarakatan",
    name: "Luna",
    quote: "Bersihkan hatimu dengan dzikir dan doa.",
  },
  {
    uid: 20,
    id: "Div Sosial & Kemasyarakatan",
    name: "Azizah",
    quote: "Jadilah pribadi yang selalu memberi manfaat.",
  },
  {
    uid: 21,
    id: "Kadiv Kreasi & Inovasi",
    name: "Abdillah",
    quote: "Hafal 30 juz adalah impian setiap muslim.",
  },
  {
    uid: 22,
    id: "Div Kreasi & Inovasi",
    name: "Rasyha Wijaya",
    quote: "Anime hanyalah hiburan, jangan sampai mengganggu ibadah.",
  },
  {
    uid: 23,
    id: "Div Kreasi & Inovasi",
    name: "Radit",
    quote: "perang sarung adalah hal yang tidak baik, apalagi perang fisik.",
  },
  {
    uid: 24,
    id: "Div Kreasi & Inovasi",
    name: "Zhafira Naswa",
    quote: "Yang baik itu adalah yang bermanfaat bagi orang lain.",
  },
];

const Anggotaremas = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const maxCards = 4;
  const displayedMembers = isDesktop
    ? members
    : showAll
      ? members
      : members.slice(0, maxCards);

  return (
    <div className="p-4">
      <h2 className="text-4xl text-green-900 font-bold mb-8" id="tentang">
        Our team
      </h2>

      <div
        className={`grid gap-4 ${
          isDesktop ? "grid-cols-10 grid-rows-8" : "grid-cols-2 sm:grid-cols-4"
        }`}
      >
        {displayedMembers.map((member, index) => {
          if (isDesktop) {
            const colStart = (index % 5) * 2 + 1;
            const rowStart = Math.floor(index / 5) * 2 + 1;

            return (
              <div
                key={member.uid}
                className="bg-green-100 border border-green-700 rounded-lg shadow-md p-4 flex flex-col justify-between"
                style={{
                  gridColumnStart: colStart,
                  gridColumnEnd: colStart + 2,
                  gridRowStart: rowStart,
                  gridRowEnd: rowStart + 2,
                }}
              >
                <div>
                  <h3 className="text-lg font-bold text-green-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-700 italic">
                    &quot;{member.quote}&quot;
                  </p>
                </div>
                <div className="mt-4 text-right text-xs text-green-900">
                  {member.id}
                </div>
              </div>
            );
          } else {
            return (
              <div
                key={member.uid}
                className="bg-green-100 border border-green-700 rounded-lg shadow-md p-4 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-green-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-xs text-gray-700 italic">
                    &quot;{member.quote}&quot;
                  </p>
                </div>
                <div className="mt-4 text-right text-xs text-green-900">
                  {member.id}
                </div>
              </div>
            );
          }
        })}
      </div>

      {/* Tombol hanya muncul di mobile */}
      {!isDesktop && members.length > maxCards && (
        <div className="mt-3 text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-800 transition"
          >
            {showAll
              ? "Sembunyikan Beberapa Anggota"
              : `Lihat Semua Anggota Remaja Masjid (${members.length})`}
          </button>
        </div>
      )}
    </div>
  );
};

export default Anggotaremas;
