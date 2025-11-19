"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/elements/button";
import { MenuItem } from "@/types/dictionary";
import CartIcon from "@/public/assets/icons/shopping-cart.svg";
import LangSwitcher from "@/components/elements/langSwitcher";

import MobileMenu from "./mobileMenu";

const HeaderMenu = ({ dict, lang }: { dict: any; lang: string }) => {
  const [bgIsVisible, setBgIsVisible] = useState(false);
  const [submenuBgIsVisible, setSubmenuBgIsVisible] = useState(false);
  const [submenuIsOpen, setSubmenuIsOpen] = useState(false);
  const [submenuData, setSubmenuData] = useState<MenuItem | null>(null);
  const submenuRef = useRef<HTMLDivElement>(null);

  const menu: MenuItem[] = dict.menu;

  // style the header with bg-blau-950 when scrollingdown
  const handleScroll = () => {
    if (window.scrollY > 0) {
      setBgIsVisible(true);
    } else {
      setBgIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleOpenSubmenu = (item: MenuItem) => {
    setSubmenuIsOpen(true);
    setSubmenuBgIsVisible(true);
    setSubmenuData(item);
  };

  const handleCloseSubmenu = () => {
    setSubmenuIsOpen(false);
    setSubmenuBgIsVisible(false);
    setSubmenuData(null);
  };

  useEffect(() => {
    if (submenuIsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [submenuIsOpen]);

  return (
    <nav
      className={`flex w-full h-full px-[2%] justify-center header ${
        bgIsVisible || submenuBgIsVisible
          ? "bg-blue-950/90 backdrop-blur-sm"
          : "bg-transparent"
      } relative z-30`}
    >
      <div className="flex flex-row w-full h-full items-center justify-between">
        <div className="flex w-auto h-auto ">
          {(bgIsVisible || submenuBgIsVisible) && (
            <Link
              href={`/${lang}`}
              className="text-retrocream hover:text-retrocream/60 text-[16px] md:text-[18px] font-black leading-0 whitespace-nowrap"
            >
              CLASSIC HERITAGE
            </Link>
          )}
        </div>
        <div className="hidden md:flex flex row w-auto h-auto items-center gap-12">
          <div className="flex flex row w-auto h-auto items-center gap-4">
            {menu.map((item: MenuItem) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-retrocream text-sm font-medium font-primary hover:text-retrocream/60 whitespace-nowrap active:scale-95"
                onMouseOver={() => {
                  handleOpenSubmenu(item);
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex flex row w-auto h-auto items-center gap-4">
            <LangSwitcher lang={lang} />
            <Button
              variant="outline"
              className="text-primary border-none  hover:bg-white/10 hover:text-white active:scale-95"
            >
              Login
            </Button>
            <CartIcon className="W-6 h-6 text-retrocream hover:text-retrocream/60 cursor-pointer active:scale-95" />
          </div>
        </div>
        <div className="flex md:hidden flex row w-auto h-auto items-center gap-6">
          <CartIcon className="W-6 h-6 text-retrocream hover:text-retrocream/60 cursor-pointer active:scale-95" />
          <MobileMenu dict={dict} />
        </div>
      </div>
      {submenuIsOpen && (
        <div
          ref={submenuRef}
          className="absolute top-16 left-0 w-full h-48 bg-blue-950 z-30"
          onMouseLeave={() => {
            handleCloseSubmenu();
          }}
        ></div>
      )}
    </nav>
  );
};

export default HeaderMenu;
