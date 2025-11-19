import { getDictionary } from "@/app/[lang]/dictionaries";
import { MenuItem, HeaderProps } from "@/types/dictionary";
import HeaderMenu from "./headerMenu";

export default async function Header({ params }: HeaderProps) {
  const lang = await params;
  const dict = await getDictionary(lang.lang);

  if (!dict) {
    return null;
  }

  return (
    <header className="fixed flex flex-col w-full h-16 justify-center z-30 header">
      <HeaderMenu dict={dict} lang={lang.lang} />
    </header>
  );
}
