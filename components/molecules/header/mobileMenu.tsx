"use client";

import MenuIcon from "@/public/assets/icons/burger.svg";
import { MobileMenuProps } from "@/types/dictionary";
import { useEffect, useState } from "react";

const MobileMenu = ({ dict }: MobileMenuProps) => {
  const [menuIsOpen, setMenuIsOpen] = useState(false);

  useEffect(() => {
    if (menuIsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuIsOpen]);
  return (
    <div className="flex md:hidden flex row w-auto h-auto items-center gap-12 relative">
      <MenuIcon
        className="W-6 h-6 text-primary hover:text-primary/60 cursor-pointer active:scale-95"
        onClick={() => setMenuIsOpen(!menuIsOpen)}
      />
      {menuIsOpen && (
        <div
          className={`fixed top-0 left-0 flex flex-col bg-black/60 transition-[width] duration-500 ease-in-out z-30 ${
            menuIsOpen ? "w-full h-[100dvh]" : "w-full md:w-0 h-0 md:h-[100dvh]"
          } justify-between items-end overflow-hidden `}
          onClick={() => setMenuIsOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default MobileMenu;
