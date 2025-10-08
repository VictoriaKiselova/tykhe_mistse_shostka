import Image from "next/image";
import Link from "next/link";
import { FaInstagramSquare } from "react-icons/fa";

export default function Header() {
  return (
    <header className="fixed w-full  bg-transparent backdrop-blur-xl">
      <div className="mx-auto flex items-center justify-between gap-[4px] p-[16px] md:px-[32px] xl:py-[32px] xl:px-[72px]">
        <div className="flex items-center gap-[8px] cursor-pointer">
          <Image
            src="/Images/111o_2025-10-08_15-29-02.jpg"
            alt="Інстаграм"
            width={50}
            height={50}
          />
          <h3 className="text-fuchsia-100 text-[16px] md:text-[20px] xl:text-[28px] font-[600] uppercase">
            Тихе місце
          </h3>
        </div>

        <Link
          href="https://www.instagram.com/tykhe_mistse_shostka/"
          target="_blank">
          <div className="w-[32px] h-[32px] rounded-md bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center hover:scale-105 transition-transform">
            <FaInstagramSquare className="text-white w-[24px] h-[24px] fill-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600" />
          </div>
        </Link>
      </div>
    </header>
  );
}
