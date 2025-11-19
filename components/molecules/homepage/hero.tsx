"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */

import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/elements/carousel";

export default function Hero({ dict }: { dict: any }) {
  return (
    <section className="flex flex-col w-full h-auto  justify-center bg-blue-950">
      <Carousel
        /*  plugins={[
          Autoplay({
            delay: 3000,
          }),
        ]}
        opts={{
          align: "start",
          loop: true,
        }} */
        className="h-full overflow-visible"
      >
        <CarouselContent className="h-full overflow-visible" id="carousel">
          <CarouselItem className="h-full overflow-visible">
            <div className="flex flex-col w-full max-w-[1480px] h-full pr-[5%] pt-4 pb-24 relative ">
              <img
                src="/assets/images/stripes.png"
                alt="stripes"
                className="w-full h-full"
              />

              <div className="absolute flex flex-col w-full max-w-[700px] h-full ">
                <div className="flex w-1/2 h-auto ">
                  <h1 className="text-retrocream text-[min(12vw,174px)] font-semibold ">
                    {dict?.landing?.hero?.title1}
                  </h1>
                </div>
                <div className="flex w-auto  h-auto ">
                  <span className="text-retrocream text-[min(12vw,174px)] font-semibold leading-4 ">
                    {dict?.landing?.hero?.title2}
                  </span>
                </div>
              </div>
              <div className="flex flex-col w-full h-auto mt-2 md:mt-4 px-1 md:px-2">
                <span className="text-retrocream text-sm md:text-2xl lg:text-3xl font-semibold text-pretty">
                  {dict?.landing?.hero?.subtitle}
                </span>
              </div>
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="flex flex-col w-full h-full relative bg-blue-500">
              <img
                src="/assets/images/hero-backdating.webp"
                alt="stripes"
                className="w-auto h-full object-cover rotate-y-180"
              />
              {/* <div className="absolute flex flex-col w-full max-w-[700px] h-full ">
                <div className="flex w-1/2 h-auto ">
                  <h1 className="text-primary text-[min(12vw,174px)] font-semibold ">
                    {dict?.landing?.hero?.title1}
                  </h1>
                </div>
                <div className="flex w-auto  h-auto ">
                  <span className="text-primary text-[min(12vw,174px)] font-semibold leading-4 ">
                    {dict?.landing?.hero?.title2}
                  </span>
                </div>
              </div>
            <div className="flex flex-col w-full h-auto mt-2 md:mt-4 px-1 md:px-2">
              <span className="text-primary text-sm md:text-2xl lg:text-3xl font-semibold text-pretty">
                {dict?.landing?.hero?.subtitle}
              </span>
            </div> */}
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </section>
  );
}
