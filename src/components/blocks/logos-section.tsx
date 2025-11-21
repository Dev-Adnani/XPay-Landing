
"use client";

import AutoScroll from "embla-carousel-auto-scroll";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/blocks/carousel";

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}

interface Logos3Props {
  heading?: string;
  logos?: Logo[];
  className?: string;
}

const Logos3 = ({
  heading = "Trusted by these companies",
  logos = [
    {
      id: "logo-1",
      description: "Company Logo 1",
      image: "https://framerusercontent.com/images/fhWqtERBbg8ZiGXHUdCFsk3PbA.png?width=650&height=141",
      className: "h-7 w-auto",
    },
    {
      id: "logo-2",
      description: "Company Logo 2",
      image: "https://framerusercontent.com/images/RnSwEmBfEQKONKIJV67eMTlCeE.png?width=533&height=160",
      className: "h-7 w-auto",
    },
    {
      id: "logo-3",
      description: "Company Logo 3",
      image: "https://framerusercontent.com/images/rXnBovQLr02VGjtUoRGJHZlk3U.png?width=400&height=160",
      className: "h-7 w-auto",
    },
    {
      id: "logo-4",
      description: "Company Logo 4",
      image: "https://framerusercontent.com/images/5IPkyls2VVp4H4UQidqt39TyM.png?width=538&height=160",
      className: "h-7 w-auto",
    },
    {
      id: "logo-5",
      description: "Company Logo 5",
      image: "https://framerusercontent.com/images/uYUl4qYncFWDksxCu8fD0csk18.png?width=400&height=160",
      className: "h-7 w-auto",
    },
    {
      id: "logo-6",
      description: "Company Logo 6",
      image: "https://framerusercontent.com/images/ze84ER7Z5QSHNA8BsKmckmkfsBw.png?width=414&height=154",
      className: "h-7 w-auto",
    },
    {
      id: "logo-7",
      description: "Company Logo 7",
      image: "https://framerusercontent.com/images/UZi9L4uwUwz0MaVrQyo5YDIgEs.webp?width=600&height=200",
      className: "h-7 w-auto",
    },
    {
      id: "logo-8",
      description: "Company Logo 8",
      image: "https://framerusercontent.com/images/YehVffrWpEKtDSRmxCwilmnpw.svg?width=244&height=61",
      className: "h-7 w-auto",
    },
    {
      id: "logo-9",
      description: "Company Logo 9",
      image: "https://framerusercontent.com/images/2xswj7ORorGWCYLk95sz9u5aR8.webp?width=640&height=172",
      className: "h-7 w-auto",
    },
  ],
}: Logos3Props) => {
  return (
    <section className="w-full py-12">
      <div className="container mx-auto px-4">
        <div className="space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-wide text-balance md:text-3xl lg:text-4xl xl:text-5xl">
              {heading}
            </h1>
          </div>
          <div className="relative flex items-center justify-center">
          <Carousel
            opts={{ loop: true }}
            plugins={[AutoScroll({ playOnInit: true })]}
          >
            <CarouselContent className="ml-0">
              {logos.map((logo) => (
                <CarouselItem
                  key={logo.id}
                  className="flex basis-1/3 justify-center pl-0 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
                >
                  <div className="mx-10 flex shrink-0 items-center justify-center">
                    <div>
                      <img
                        src={logo.image}
                        alt={logo.description}
                        className={logo.className}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Logos3 };

