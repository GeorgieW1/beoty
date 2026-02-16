'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function Hero() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ backgroundColor: '#FDFBF7' }}>
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            objectFit: 'cover',
            width: '100%',
            height: '100%'
          }}
        >
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Dark_Chocolate_Lady_s_Cream_Application-W2RuTqydBHBQnV1snyHkB86FNFObpT.mp4" type="video/mp4" />
        </video>
        {/* Simplified Overlay */}
        <div className="absolute inset-0 bg-background/40 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full pt-16 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="w-full lg:max-w-xl mx-auto lg:mx-0 text-center lg:text-left">
            <motion.span
              className="text-sm uppercase mb-6 block text-foreground animate-blur-in opacity-0 tracking-normal font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Natural Skincare
            </motion.span>
            <motion.h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 text-balance text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="block font-semibold">Glow gently.</span>
              <span className="block font-semibold sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-4xl" style={{ color: '#D4AF37' }}>Naturally you.</span>
            </motion.h2>
            <motion.p
              className="text-lg leading-relaxed mb-10 max-w-md mx-auto lg:mx-0 text-foreground"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Discover skincare that breathes with you. Pure ingredients, gentle rituals, radiant results.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-opacity-90 w-full sm:w-auto"
                style={{ backgroundColor: '#D4AF37', color: '#0D0D0D' }}
              >
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 boty-transition" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground">
        <span className="text-xs tracking-widest uppercase font-bold">Scroll</span>
        <div className="w-px h-12 bg-foreground/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-foreground/60 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
