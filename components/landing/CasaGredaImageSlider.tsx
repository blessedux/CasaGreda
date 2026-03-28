"use client"

import * as React from "react"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

export type Slide = {
  id: string
  src: string
  alt: string
  caption?: string
}

const defaultSlides: Slide[] = [
  {
    id: "1",
    src: "/site_under_construction.webp",
    alt: "Casa Greda — Cerámica ancestral",
    caption: "Tradición en tu mesa",
  },
  {
    id: "2",
    src: "/dark-clay-pottery-texture-with-warm-lighting.jpg",
    alt: "Textura de greda y luz cálida",
    caption: "Cerámica ancestral chilena",
  },
  {
    id: "3",
    src: "/placeholder.jpg",
    alt: "Detalle artesanal",
    caption: "Hecho a mano",
  },
]

type CasaGredaImageSliderProps = {
  slides?: Slide[]
  autoPlayInterval?: number
  autoPlay?: boolean
  className?: string
}

export function CasaGredaImageSlider({
  slides = defaultSlides,
  autoPlayInterval = 6000,
  autoPlay = true,
  className,
}: CasaGredaImageSliderProps) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    if (!api) return
    setCurrent(api.selectedScrollSnap())
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("reInit", onSelect)
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  React.useEffect(() => {
    if (!api || !autoPlay) return
    const id = window.setInterval(() => {
      if (api.canScrollNext()) api.scrollNext()
      else api.scrollTo(0)
    }, autoPlayInterval)
    return () => window.clearInterval(id)
  }, [api, autoPlay, autoPlayInterval])

  const slide = slides[current]

  return (
    <div className={cn("w-full max-w-3xl mx-auto", className)}>
      <Carousel
        setApi={setApi}
        opts={{ loop: true, align: "start" }}
        className="relative w-full"
      >
        <div className="relative overflow-hidden rounded-2xl bg-[#2a2520] shadow-2xl ring-1 ring-[#c0a38b]/20">
          <CarouselContent className="ml-0">
            {slides.map((s) => (
              <CarouselItem key={s.id} className="pl-0 basis-full">
                <div className="relative aspect-[2/1] w-full">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 672px"
                    priority={s.id === slides[0]?.id}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f0e0d]/70 to-transparent"
                    aria-hidden
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious
            className="absolute left-4 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full border border-[#c0a38b]/35 bg-[#0f0e0d]/70 text-[#eae7e3] backdrop-blur-sm hover:bg-[#c0a38b]/25 hover:text-[#fff]"
          />
          <CarouselNext
            className="absolute right-4 top-1/2 z-10 h-12 w-12 -translate-y-1/2 rounded-full border border-[#c0a38b]/35 bg-[#0f0e0d]/70 text-[#eae7e3] backdrop-blur-sm hover:bg-[#c0a38b]/25 hover:text-[#fff]"
          />

          <div
            className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full border border-[#c0a38b]/20 bg-[#0f0e0d]/55 px-3 py-2 backdrop-blur-md"
            role="tablist"
            aria-label="Slide"
          >
            {slides.map((_, index) => (
              <button
                key={slides[index].id}
                type="button"
                role="tab"
                aria-selected={index === current}
                aria-label={`Ir al slide ${index + 1}`}
                className={cn(
                  "rounded-full transition-all duration-300",
                  index === current
                    ? "h-2.5 w-8 bg-[#c0a38b]"
                    : "h-2.5 w-2.5 bg-[#eae7e3]/40 hover:bg-[#eae7e3]/65"
                )}
                onClick={() => api?.scrollTo(index)}
              />
            ))}
          </div>
        </div>
      </Carousel>

      {slide && (
        <div className="mt-6 text-center">
          <h3 className="text-xl font-semibold text-[#c0a38b] md:text-2xl">
            {slide.caption ?? slide.alt}
          </h3>
          <p className="mt-1 text-sm text-[#b8b2ab]">
            Flechas del teclado o botones • {current + 1} de {slides.length}
          </p>
        </div>
      )}
    </div>
  )
}
