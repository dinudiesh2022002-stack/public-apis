"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "8%"]);

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-lavender/70 via-cream to-cream"
    >
      {/* Quiet background geometry — two soft forms, no more */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-powder/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[36rem] w-[36rem] rounded-full bg-mist blur-2xl" />

      <div className="container-x grid items-end gap-12 pb-28 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-36 lg:pt-20">
        {/* Copy */}
        <div className="lg:col-span-6 lg:pb-16">
          <motion.p className="eyebrow" {...fade(0.05)}>
            Complete dental care for the whole family
          </motion.p>

          <motion.h1
            id="hero-heading"
            className="mt-6 text-[2.7rem] font-medium leading-[1.04] sm:text-[3.9rem] lg:text-[3.6rem] xl:text-[4.5rem]"
            {...fade(0.15)}
          >
            Healthy Smiles.
            <br />
            <span className="whitespace-nowrap">
              <span className="italic">A Brighter</span> Austin.
            </span>
          </motion.h1>

          <motion.div
            aria-hidden
            className="mt-7 h-[3px] w-28 origin-left rounded-full bg-peach"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />

          <motion.p className="mt-7 max-w-[30rem] text-[1.06rem] leading-[1.7] text-navy/80 sm:text-[1.12rem]" {...fade(0.3)}>
            From routine checkups to advanced orthodontics, Brident Dental &amp; Orthodontics is here for your
            family&rsquo;s oral health at every stage of life.
          </motion.p>

          <motion.div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8" {...fade(0.42)}>
            <Button href="#appointment" variant="blue" className="w-full sm:w-auto">
              Book an Appointment
            </Button>
            <a href="#services" className="group inline-flex items-center justify-center gap-3 font-medium text-navy">
              <span className="link-quiet">Explore Our Services</span>
              <span className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-navy/25 transition-all duration-300 group-hover:bg-navy group-hover:text-white group-hover:ring-navy">
                <Play className="ml-0.5 h-3.5 w-3.5" aria-hidden />
              </span>
            </a>
          </motion.div>
        </div>

        {/* Image: an arched editorial frame */}
        <div className="relative lg:col-span-6">
          <div aria-hidden className="absolute -bottom-6 -left-6 hidden h-40 w-40 rounded-full bg-peach/35 sm:block" />
          <div aria-hidden className="absolute -right-4 top-10 hidden h-[78%] w-[72%] rounded-t-full bg-powder/35 sm:block lg:-right-8" />
          <motion.div
            className="relative mx-auto aspect-[4/5] w-full max-w-[33rem] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-mist shadow-[var(--shadow-lift)] lg:mr-0"
            initial={reduce ? false : { opacity: 0, clipPath: "inset(18% 0% 0% 0% round 999px 999px 32px 32px)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 999px 999px 32px 32px)" }}
            transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className="absolute inset-[-6%_0]" style={{ y: imgY }}>
              <Image
                src="/images/hero-consultation.webp"
                alt="A smiling dentist in a white coat talking with a patient during a consultation"
                fill
                preload
                sizes="(min-width: 1024px) 34rem, 92vw"
                className="object-cover object-[50%_30%]"
              />
            </motion.div>
          </motion.div>

          <motion.p
            className="relative mx-auto mt-5 flex max-w-[33rem] items-center gap-3 text-[0.85rem] text-muted lg:mr-0"
            {...fade(0.7)}
          >
            <span className="h-px w-8 bg-navy/25" aria-hidden />
            General dentistry, orthodontics &amp; pediatric care — one Austin office.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
