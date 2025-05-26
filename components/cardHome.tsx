import {
  CalendarCheck,
  Users,
  BookOpenCheck,
  School,
  Info,
  HandCoins,
} from "lucide-react";
import Link from "next/link";

const cards = [
  {
    title: "Jadwal Sholat",
    icon: <CalendarCheck size={32} />,
    href: "/AlqurandanSholat/JadwalSholat",
  },
  {
    title: "Remaja Masjid",
    icon: <Users size={32} />,
    href: "/remajamasjid",
  },
  {
    title: "Qur'an Online",
    icon: <BookOpenCheck size={32} />,
    href: "/AlqurandanSholat/Alquran",
  },
  {
    title: "TPQ & TPA",
    icon: <School size={32} />,
    href: "/tpa",
  },
  {
    title: "Tentang Kami",
    icon: <Info size={32} />,
    href: "/tentang",
  },
  {
    title: "Infaq dan Sedekah",
    icon: <HandCoins size={32} />,
    href: "/donasi",
  },
];

const CardHome = () => {
  return (
    <div className="px-4 md:px-6 py-8">
      <p className="text-center font-semibold text-black text-2xl sm:text-3xl md:text-4xl mb-8">
        Jelajahi Website Masjid An-Nur
      </p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map((card, index) => (
          <Link
            href={card.href}
            key={index}
            className="rounded-xl flex flex-col justify-center items-center text-white bg-green-900 py-8 shadow-md hover:bg-green-800 hover:scale-105 transition-all duration-300"
          >
            {card.icon}
            <span className="mt-2 font-semibold text-sm text-center px-2">
              {card.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CardHome;
