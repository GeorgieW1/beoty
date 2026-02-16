'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Recycle, Leaf, Flower2, Globe } from 'lucide-react';

const benefits = [
  {
    icon: Recycle,
    title: 'Eco-Friendly Packaging',
    description: 'Recyclable and biodegradable materials',
  },
  {
    icon: Leaf,
    title: '100% Natural',
    description: 'No synthetic chemicals or parabens',
  },
  {
    icon: Flower2,
    title: 'Plant-Based',
    description: 'Botanical extracts and essential oils',
  },
  {
    icon: Globe,
    title: 'Ethical Sourcing',
    description: 'Fair trade certified ingredients',
  },
];

export function FeatureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const bentoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (bentoRef.current) {
      observer.observe(bentoRef.current);
    }

    return () => {
      if (bentoRef.current) {
        observer.unobserve(bentoRef.current);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#FDFBF7' }}>
      {/* Background gradient */}
      <div className="absolute inset-0 z-0" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-20 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span
            className="text-sm tracking-[0.3em] uppercase mb-4 block font-semibold"
            style={{ color: '#D4AF37' }}
            variants={itemVariants}
          >
            Why Boty
          </motion.span>
          <motion.h2
            className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight mb-6 text-balance"
            style={{ color: '#0D0D0D' }}
            variants={itemVariants}
          >
            Care that
            <br />
            <span style={{ color: '#D4AF37' }}>breathes.</span>
          </motion.h2>
          <motion.p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#2C2C2C' }}
            variants={itemVariants}
          >
            We believe skincare should be a gentle ritual, not a complicated routine. Every product is crafted with intention and love for your skin.
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          ref={bentoRef}
          className="grid md:grid-cols-4 md:grid-rows-[300px_300px] gap-6 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Left Large Block - Plant-Based Video */}
          <motion.div
            className="relative rounded-3xl overflow-hidden h-[500px] md:h-auto md:col-span-2 md:row-span-2 transition-all duration-700 ease-out group"
            variants={itemVariants}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c4baaf67-b900-4b90-af2a-daf25a5a4b78-5un5eTbj9Z67qEtEdsQwlYrte9dZM9.mp4" type="video/mp4" />
            </video>
            {/* Overlay Card */}
            <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-3">
                <div>
                  <h3 className="text-xl mb-2 font-semibold" style={{ color: '#0D0D0D' }}>
                    100% <span style={{ color: '#D4AF37' }}>Plant-Based</span>
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#2C2C2C' }}>
                    Formulated exclusively with botanical ingredients and natural plant extracts.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Top Right - 100% Natural */}
          <motion.div
            className="rounded-3xl p-8 flex flex-col justify-center md:col-span-2 relative overflow-hidden transition-all duration-700 ease-out border-2"
            style={{ 
              backgroundColor: '#F5F1E8',
              borderColor: '#D4AF37'
            }}
            variants={itemVariants}
          >
            <div className="relative z-10">
              <Leaf className="w-8 h-8 mb-4" style={{ color: '#D4AF37' }} />
              <h3 className="text-3xl md:text-4xl mb-2 font-semibold" style={{ color: '#0D0D0D' }}>
                100% Natural
              </h3>
              <p className="mb-4" style={{ color: '#2C2C2C' }}>
                No synthetic chemicals, parabens, or harmful additives.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium" style={{ color: '#0D0D0D' }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D4AF37' }} />
                  <span>Pure botanical extracts</span>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium" style={{ color: '#0D0D0D' }}>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D4AF37' }} />
                  <span>Gentle on all skin types</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bottom Right - Eco-Friendly Packaging */}
          <motion.div
            className="rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden md:col-span-2 transition-all duration-700 ease-out border-2"
            style={{ 
              backgroundColor: '#FDFBF7',
              borderColor: '#D4AF37'
            }}
            variants={itemVariants}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            >
              <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a0b7c364-afa9-4afa-9716-45718578cc01-Ih8UaqQr1bl8aoNlbRha4FgaQ65eXX.mp4" type="video/mp4" />
            </video>
            <div className="relative z-10 flex flex-col justify-center">
              <Recycle className="w-8 h-8 mb-4" style={{ color: '#D4AF37' }} />
              <h3 className="text-2xl md:text-3xl mb-2 font-semibold" style={{ color: '#0D0D0D' }}>
                Eco-Friendly Packaging
              </h3>
              <p className="text-sm" style={{ color: '#2C2C2C' }}>
                Sustainable, recyclable materials that care for the planet.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Skincare Benefits Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              className="group p-6 rounded-2xl border-2 boty-transition hover:scale-[1.02]"
              style={{
                backgroundColor: '#F5F1E8',
                borderColor: '#D4AF37'
              }}
              variants={itemVariants}
              custom={idx}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 group-hover:opacity-80 boty-transition" style={{ backgroundColor: '#E8DCC8' }}>
                <benefit.icon className="w-6 h-6" style={{ color: '#D4AF37' }} />
              </div>
              <h3 className="font-semibold mb-2" style={{ color: '#0D0D0D' }}>{benefit.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#2C2C2C' }}>{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
