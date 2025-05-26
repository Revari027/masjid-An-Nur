const Berita = () => {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-green-900">Berita Terbaru</h1>
        <p className="mt-4 text-lg text-green-700">
          Dapatkan informasi terbaru tentang kegiatan dan berita terkini.
        </p>

        <div className="grid grid-cols-6 grid-rows-6 gap-4">
          <div className="col-span-2 row-span-2">1</div>
          <div className="col-span-2 row-span-2 col-start-3">2</div>
          <div className="col-span-2 row-span-2 col-start-5">3</div>
          <div className="col-span-2 row-span-2 row-start-3">4</div>
          <div className="col-span-2 row-span-2 col-start-3 row-start-3">5</div>
          <div className="col-span-2 row-span-2 col-start-5 row-start-3">6</div>
          <div className="col-span-2 row-span-2 row-start-5">7</div>
          <div className="col-span-2 row-span-2 col-start-3 row-start-5">8</div>
          <div className="col-span-2 row-span-2 col-start-5 row-start-5">9</div>
        </div>
        <div>
          
        </div>
      </div>
    </div>
  );
};
export default Berita;
