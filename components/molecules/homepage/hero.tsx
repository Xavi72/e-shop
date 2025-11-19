/* eslint-disable @next/next/no-img-element */

export default function Hero() {
  return (
    <section className="flex flex-col w-full h-full min-h-screen justify-center ">
      <div className="flex w-full max-w-[1480px] h-full pr-[5%] relative ">
        <img
          src="/assets/images/stripes.png"
          alt="stripes"
          className="w-full h-full"
        />
        <div className="absolute flex flex-col w-full max-w-[700px] h-full ">
          <div className="flex w-1/2 h-auto ">
            <h1 className="text-primary text-[min(12vw,174px)] font-semibold ">
              Classic
            </h1>
          </div>
          <div className="flex w-auto  h-auto ">
            <span className="text-primary text-[min(12vw,174px)] font-semibold leading-4 ">
              Heritage
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
