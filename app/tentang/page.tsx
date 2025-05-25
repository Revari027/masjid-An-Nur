import Image from "next/image";
import { Carousel } from "flowbite-react"; // Pastikan sudah install flowbite-react

const Tentang = () => {
  const slides = [
    {
      src: "/assets/galerimasjid2.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid1.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/takbiran.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
  ];

  return (
    <div className="bg-green-900 text-white min-h-screen relative">
      {/* Background Layer */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-green-900 to-green-800 opacity-50"
        style={{
          backgroundImage: "url('/assets/bg-tentang.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12 space-y-16">
        
        {/* Logo & Deskripsi */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <Image
              src="/assets/dkm.png"
              alt="Logo DKM"
              width={120}
              height={120}
              className="rounded-full object-cover w-28 h-28 md:w-32 md:h-32"
            />
          </div>
          <div className="text-center md:text-left md:max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Masjid An-Nur</h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
              Masjid An-Nur adalah pusat kegiatan keagamaan dan sosial masyarakat
              yang berada di jantung komunitas. Kami berkomitmen untuk menjadi
              tempat ibadah, pembinaan generasi muda, dan wadah persatuan umat Islam
              di lingkungan sekitar.
            </p>
          </div>
        </div>

        {/* Sejarah */}
        <div className="md:max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">Sejarah</h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
            Masjid An-Nur dibangun pada tahun 1990 sebagai bentuk kepedulian masyarakat
            terhadap kebutuhan tempat ibadah yang layak dan representatif. Dalam
            perjalanannya, masjid ini terus berkembang menjadi pusat aktivitas keislaman
            mulai dari kajian rutin, kegiatan remaja masjid, hingga kegiatan sosial
            kemasyarakatan.
          </p>
        </div>

        {/* Galeri Carousel */}
        <div className="h-64 sm:h-72 md:h-96 lg:h-[32rem] xl:h-[36rem] 2xl:h-[40rem] rounded-xl overflow-hidden shadow-2xl">
          <Carousel>
            {slides.map((slide, index) => (
              <div key={index} className="relative w-full h-full">
                <Image
                  src={slide.src}
                  alt={`Slide ${index + 1}`}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white text-center px-4">
                  <h2 className="text-2xl md:text-4xl font-bold">{slide.title}</h2>
                  <p className="text-base md:text-xl mt-2">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Tentang;
