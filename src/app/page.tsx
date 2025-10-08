import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";

export default function Home() {
  return (
    <div className="mx-auto w-full h-screen bg-[url('/Images/photo_2025-10-08_13-30-20.jpg')] bg-cover bg-center  bg-no-repeat bg-fixed max-w-[1660px] min-w-[320px]">
      <Header />

      <div className="p-[16px] md:px-[32px] xl:px-[72px]  pt-[107px] xl:pt-[139px]">
        <Hero />
      </div>
    </div>
  );
}
