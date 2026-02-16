"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Ngozi A.",
    location: "Lagos",
    rating: 5,
    text: "Omo, this Radiance Serum is the truth! My skin is glowing properly now. No more dullness at all.",
    product: "Radiance Serum"
  },
  {
    id: 2,
    name: "Zainab U.",
    location: "Abuja",
    rating: 5,
    text: "Finally found something that works for my sensitive skin in this harsh weather. The Gentle Cleanser feels so soft.",
    product: "Gentle Cleanser"
  },
  {
    id: 3,
    name: "Chioma E.",
    location: "Port Harcourt",
    rating: 5,
    text: "The Hydra Cream is too sweet. Keeps my skin hydrated all day even with the humidity here.",
    product: "Hydra Cream"
  },
  {
    id: 4,
    name: "Adeola B.",
    location: "Ibadan",
    rating: 5,
    text: "I was skeptical at first, but the Glow Serum changed my life. Everybody keeps asking what I'm using!",
    product: "Glow Serum"
  },
  {
    id: 5,
    name: "Fatima S.",
    location: "Kano",
    rating: 5,
    text: "Eco-friendly and effective. Love seeing a brand that cares about quality like this. 10/10 recommended.",
    product: "Night Cream"
  },
  {
    id: 6,
    name: "Tolu K.",
    location: "Lekki",
    rating: 5,
    text: "My breakouts have reduced significantly since I started using BEOTY. It's gentle but very effective.",
    product: "Gentle Cleanser"
  },
  {
    id: 7,
    name: "Ese O.",
    location: "Warri",
    rating: 5,
    text: "The Renewal Oil smells divine and sinks right in. My face just feels pampered every night.",
    product: "Renewal Oil"
  },
  {
    id: 8,
    name: "Kemi A.",
    location: "Victoria Island",
    rating: 5,
    text: "Cruelty-free is a big plus for me. Plus the packaging looks so expensive on my vanity.",
    product: "Hydra Cream"
  },
  {
    id: 9,
    name: "Halima Y.",
    location: "Kaduna",
    rating: 5,
    text: "Simple, natural, and effective. The Radiance Serum gives me that 'clean girl' aesthetic effortlessly.",
    product: "Radiance Serum"
  }
]

const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => (
  <div className="rounded-3xl p-6 bg-white mb-4 flex-shrink-0 border border-gray-100"
    style={{
      boxShadow: "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px"
    }}
  >
    {/* Stars */}
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>

    {/* Quote */}
    <p className="leading-relaxed mb-4 text-pretty font-medium text-lg font-serif tracking-wide italic" style={{ color: '#0D0D0D' }}>
      &ldquo;{testimonial.text}&rdquo;
    </p>

    {/* Author */}
    <div className="flex items-start justify-between gap-2 mt-auto">
      <div>
        <p className="text-sm font-bold" style={{ color: '#0D0D0D' }}>{testimonial.name}</p>
        <p className="text-xs text-muted-foreground">{testimonial.location}</p>
      </div>
      <span className="text-xs tracking-wide px-2 py-1 rounded-full whitespace-nowrap bg-accent/10 text-accent-foreground font-medium">
        {testimonial.product}
      </span>
    </div>
  </div>
)

export function Testimonials() {
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  const column1 = [testimonials[0], testimonials[3], testimonials[6]]
  const column2 = [testimonials[1], testimonials[4], testimonials[7]]
  const column3 = [testimonials[2], testimonials[5], testimonials[8]]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background overflow-hidden pb-24 pt-12 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block font-semibold ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}>
            Real Stories
          </span>
          <h2 className={`font-serif text-4xl leading-tight text-foreground text-balance md:text-6xl ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
            Loved by Nigeria
          </h2>
        </div>

        {/* Scrolling Testimonials */}
        <div className="relative h-[600px] overflow-hidden mask-linear-fade">
          {/* Desktop - Three Columns */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 h-full">
            {/* Column 1 - Scrolling Down */}
            <div className="relative h-full overflow-hidden">
              <div className="animate-scroll-down hover:pause-animation flex flex-col gap-4">
                {[...column1, ...column1, ...column1].map((testimonial, index) => (
                  <TestimonialCard key={`col1-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>

            {/* Column 2 - Scrolling Up */}
            <div className="relative h-full overflow-hidden">
              <div className="animate-scroll-up hover:pause-animation flex flex-col gap-4">
                {[...column2, ...column2, ...column2].map((testimonial, index) => (
                  <TestimonialCard key={`col2-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>

            {/* Column 3 - Scrolling Down */}
            <div className="relative h-full overflow-hidden">
              <div className="animate-scroll-down hover:pause-animation flex flex-col gap-4">
                {[...column3, ...column3, ...column3].map((testimonial, index) => (
                  <TestimonialCard key={`col3-${testimonial.id}-${index}`} testimonial={testimonial} />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile - Single Column */}
          <div className="md:hidden h-full overflow-hidden">
            <div className="animate-scroll-down hover:pause-animation flex flex-col gap-4">
              {[...testimonials, ...testimonials].map((testimonial, index) => (
                <TestimonialCard key={`mobile-${testimonial.id}-${index}`} testimonial={testimonial} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .mask-linear-fade {
          mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
        .pause-animation {
          animation-play-state: paused;
        }
        @keyframes scroll-down {
          0% { transform: translateY(-33.33%); }
          100% { transform: translateY(0); }
        }
        @keyframes scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-33.33%); }
        }
        .animate-scroll-down {
          animation: scroll-down 40s linear infinite;
        }
        .animate-scroll-up {
          animation: scroll-up 40s linear infinite;
        }
      `}</style>
    </section>
  )
}
