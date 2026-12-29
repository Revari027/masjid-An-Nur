import Sambutan from "@/components/Sambutan";
import DeskripsiRemas from "@/components/DeskripsiRemas";
import Anggotaremas from "@/components/AnggotaRemas";
import FormRemas from "@/components/FormRemas";
import KegiatanRemas from "@/components/KegiatanRemas";

const RemajaMasjid = () => {
  return (
    <main className="islamic-page min-h-screen overflow-hidden">
      <DeskripsiRemas />
      <Sambutan />
      <Anggotaremas />
      <KegiatanRemas />
      <FormRemas />
    </main>
  );
};

export default RemajaMasjid;
