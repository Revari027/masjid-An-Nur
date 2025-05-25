const Tentang = () => {
  return (
    <div className="bg-green-900 text-white min-h-screen relative">
      {/* Background Gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-green-900 to-green-800 opacity-50"
        style={{
          backgroundImage: "url('/assets/bg-tentang.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Konten */}
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Tentang Kami</h1>
        <p className="text-lg md:text-xl text-gray-200 mb-6">
          Remaja Masjid An-Nur adalah komunitas pemuda Islam yang aktif dalam
          berbagai kegiatan keagamaan, sosial, dan pendidikan. Kami percaya
          bahwa generasi muda memiliki peran penting dalam membangun masyarakat
          yang berakhlak dan seimbang secara spiritual.
        </p>
      </div>
    </div>
  );
};
export default Tentang;
