"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const carouselSlides = [
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/slider2-7.webp?",
        alt: "Skip the Search, Find Your Cure"
    },
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/slider1-6.webp?",
        alt: "Life-Saving Medicines, Delivered Cold & Fast"
    },
    {
        src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/slider3-5.webp?",
        alt: "Quality Assured, Trust Delivered"
    },
];

const promoCards = [
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/left1-3.webp?",
    alt: "Skip the Search, Find Your Cure promo card"
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/left2-4.webp?",
    alt: "Quality Assured, Trust Delivered promo card"
  }
];

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCurrent(api.selectedScrollSnap())

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap())
    }

    api.on("select", onSelect)

    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  const handleDotClick = (index: number) => {
    api?.scrollTo(index);
  }

  return (
    <section className="py-6 bg-background">
      <div className="max-w-[1320px] mx-auto px-4 md:px-10">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
            {promoCards.map((promo, index) => (
              <Link href="/shop" key={index} className="block w-full rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <Image
                  src={promo.src}
                  alt={promo.alt}
                  width={312}
                  height={200}
                  className="object-cover w-full h-auto"
                />
              </Link>
            ))}
          </div>

          <div 
            className="col-span-12 lg:col-span-9"
            onMouseEnter={autoplayPlugin.current.stop}
            onMouseLeave={autoplayPlugin.current.play}
          >
            <Carousel
              setApi={setApi}
              plugins={[autoplayPlugin.current]}
              opts={{
                loop: true,
              }}
              className="relative w-full rounded-2xl overflow-hidden shadow-lg"
            >
              <CarouselContent>
                {carouselSlides.map((slide, index) => (
                  <CarouselItem key={index}>
                    <Link href="/shop">
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={972}
                        height={424}
                        className="w-full h-auto object-cover"
                        priority={index === 0}
                      />
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {carouselSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => handleDotClick(index)}
                    className={cn(
                      "w-2.5 h-2.5 rounded-full transition-all duration-300",
                      current === index ? "bg-white scale-110" : "bg-white/50"
                    )}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  )
}