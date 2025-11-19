import Hero from "@/components/molecules/homepage/hero";

export default function Home() {
  return (
    <div className="flex flex-col w-full h-auto  justify-center items-center bg-retrocream pt-24 ">
      {/*    <div className="flex w-auto h-12 text-primary text-4xl font-semibold ">
        Classic Heritage
      </div>
      <div className="flex w-48 h-12 bg-retrored"></div>
      <div className="flex w-48 h-12 bg-retroorange"></div>
      <div className="flex w-48 h-12 bg-retroyellow"></div> */}
      <Hero />
      <section className="flex flex-col w-full h-auto min-h-screen justify-center items-center bg-white"></section>
    </div>
  );
}
