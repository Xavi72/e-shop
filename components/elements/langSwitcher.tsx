"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useRef } from "react";

const LangSwitcher = ({ lang }: { lang: string }) => {
  const [dropdownIsOpen, setDropdownIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  const langs = ["fr", "es", "en"];

  const handleLangChange = (lang: string) => {
    setDropdownIsOpen(false);
    router.push(`/${lang}`);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-row w-auto h-auto mt-[2px] justify-end items-center gap-1 relative">
      <span
        className="uppercase text-xs text-retrocream hover:text-retrocream/60 font-medium cursor-pointer active:scale-95"
        onClick={() => setDropdownIsOpen(!dropdownIsOpen)}
      >
        {lang}
      </span>
      {dropdownIsOpen && (
        <div
          ref={dropdownRef}
          className="absolute flex flex-col w-auto h-auto mt-[2px] justify-end items-center gap-1 bg-blue-950"
        >
          {langs.map((l, index) => (
            <span
              key={index}
              className={`uppercase cursor-pointer active:scale-95 text-xs ${
                lang === l
                  ? "font-bold text-retrocream"
                  : "font-medium text-retrocream/80"
              } hover:text-retrocream/60`}
              onClick={() => handleLangChange(l)}
            >
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
export default LangSwitcher;
