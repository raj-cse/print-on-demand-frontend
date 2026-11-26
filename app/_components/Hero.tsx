import React from "react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="bg-white lg:grid  ">
      <div className="mx-auto w-screen max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:grid md:grid-cols-2 md:items-center md:gap-20 lg:px-8">
        <div className="max-w-prose text-left">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Create
            <strong className="text-primary"> Customize </strong>& Get It
            Delivered
          </h1>

          <p className="mt-4 text-base text-pretty text-gray-700 sm:text-lg/relaxed">
            Easily personalize your print-on-demand products with just a few
            clicks. Choose designs, add your own text or artwork, and place your
            order—directly from your device.
          </p>

          <div className="mt-4 flex gap-4 sm:mt-6">
            <a
              className="inline-block rounded border border-indigo-600 bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
              href="#"
            >
              Start Designing
            </a>

            <a
              className="inline-block rounded border border-gray-200 px-5 py-3 font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900"
              href="#"
            >
              Explore Products
            </a>
          </div>
        </div>

        <Image src={"/hero.png"} alt="hero" width={540} height={540}  loading="eager" />
      </div>
    </section>
  );
};

export default Hero;
