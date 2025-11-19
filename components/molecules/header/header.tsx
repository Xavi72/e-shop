import Link from "next/link";
import { getDictionary } from "@/app/[lang]/dictionaries";
import { Button } from "@/components/elements/button";

import CartIcon from "@/public/assets/icons/shopping-cart.svg";

interface Menu {
  name: string;
  href: string;
}

export default async function Header({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const lang = await params;
  const dict = await getDictionary(lang.lang);

  if (!dict) {
    return null;
  }

  const menu: Menu[] = dict.menu;

  return (
    <nav className="fixed flex w-full h-20 px-[5%] justify-center bg-retrocream/60 z-[100]">
      <div className="flex flex-row w-full max-w-[1200px] h-full items-center justify-between">
        <div className="flex w-auto h-12 ">
          <Link
            href={`/${lang.lang}`}
            className="text-primary text-2xl font-black "
          >
            64-TO-94
          </Link>
        </div>
        <div className="flex flex row w-auto h-auto items-center gap-12">
          <div className="flex flex row w-auto h-auto items-center gap-4">
            {menu?.map((item: Menu) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-primary text-sm font-medium font-primary hover:text-primary/60 active:scale-95"
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex flex row w-auto h-auto items-center gap-4">
            <Button
              variant="outline"
              className="text-primary border-none hover:bg-primary hover:text-white active:scale-95"
            >
              Login
            </Button>
            <CartIcon className="W-6 h-6 text-primary cursor-pointer active:scale-95" />
          </div>
        </div>
      </div>
    </nav>
  );
}
