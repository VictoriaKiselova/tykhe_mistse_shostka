import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-fuchsia-950 p-[16px] sm:px-[32px] xl:py-[32px] xl:px-[72px] rounded-[20px] flex flex-col items-center sm:items-start sm:flex-row gap-[16px]">
      <div className="w-full h-auto max-w-[540px] rounded-[30px] overflow-hidden">
        <Image
          src="/Images/photo_2025-10-08_15-41-05.jpg"
          alt="Кава"
          width={250}
          height={250}
          className="w-full h-auto object-cover block"
        />
      </div>
      <h1 className="text-fuchsia-50 text-[16px]">
        <span className="uppercase font-[600]">Тихе місце</span> — це не просто
        кав’ярня. Це простір для тих, хто цінує затишок, справжній смак і щирі
        розмови. Ми обсмажуємо зерна з любов’ю, готуємо каву з повагою до
        традицій і завжди додаємо краплину тепла у кожну чашку. Тут можна
        сховатись від міської метушні, попрацювати, зустрітись із друзями або
        просто насолодитись моментом.
      </h1>
    </section>
  );
}
