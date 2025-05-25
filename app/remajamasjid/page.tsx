import Sambutan from "@/components/Sambutan";
import Image from "next/image";
import DeskripsiRemas from "@/components/DeskripsiRemas";
import Anggotaremas from "@/components/AnggotaRemas";
import FormRemas from "@/components/FormRemas";

const RemajaMasjid = () => {
  return (
    <div className="min-h-screen text-white overflow-hidden bg-white">
      <DeskripsiRemas />
      <div className="bg-white text-black px-4 pt-4 pb-20">
        <Sambutan />
      </div>
      <Anggotaremas />
      <FormRemas />
    </div>
  );
};

export default RemajaMasjid;
