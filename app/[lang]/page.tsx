import Hero from "@/components/molecules/homepage/hero";
import { getDictionary } from "@/app/[lang]/dictionaries";

export default async function Home({ params }: { params: { lang: string } }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-col w-full h-auto justify-center items-center">
      <Hero dict={dict} />
      <section className="flex flex-col w-full h-auto min-h-screen justify-center items-center bg-white"></section>
    </div>
  );
}
