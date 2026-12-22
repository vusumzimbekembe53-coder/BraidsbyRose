import { motion } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import heroVideo from '../assets/Hero.mp4'

const Hero = () => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[760px] overflow-hidden bg-[#352927] md:min-h-[850px]"
    >
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className="h-full w-full object-cover motion-reduce:hidden"
        />

        <div className="absolute inset-0 bg-[#241B19]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#241B19]/65 via-transparent to-transparent" />
      </div>

      {/* Hero content */}
      <div className="container relative z-10 flex min-h-[760px] items-center py-24 md:min-h-[850px]">
        <div className="max-w-[760px]">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-9 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#E8C5BD]" />

            <span className="text-[10px] font-medium uppercase tracking-[4px] text-[#E8C5BD]">
              Welcome to Braids by Rose
            </span>
          </motion.div>

          {/* Main SEO heading */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="serif-font text-[clamp(3.8rem,8vw,7rem)] font-medium leading-[1.08] tracking-[-3px] text-white"
          >
            Beauty begins
            <br />
            with beautiful
            <br />
            <span className="italic text-[#E8C5BD]">
              hair.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-9 max-w-[440px] text-[14px] leading-[2] text-white/75 md:text-[15px]"
          >
            Discover beautiful knotless braids, boho styles,
            Fulani hairstyles and more at Braids by Rose
            in Rondebult, Germiston. A little time for yourself,
            a fresh new look, and hair that makes you feel beautiful.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-11 flex flex-wrap items-center gap-5"
          >
            <a
              href="#booking"
              className="group inline-flex min-h-[54px] items-center justify-center gap-5 rounded-full border border-[#E8C5BD] bg-[#E8C5BD] px-8 py-4 text-[12px] font-semibold tracking-wide text-[#352927] transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white"
            >
              Book Your Appointment

              <ArrowUpRight
                size={17}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#hairstyles"
              className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-white/40 px-7 py-4 text-[12px] font-medium text-white transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              <Play size={13} aria-hidden="true" />
              Explore Hairstyles
            </a>
          </motion.div>

          {/* Bottom detail */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-20 flex flex-wrap items-center gap-4"
          >
            <span className="serif-font text-xl italic text-[#E8C5BD]">
              Braids by Rose
            </span>

            <span className="h-px w-10 bg-white/40" />

            <span className="text-[9px] uppercase tracking-[3px] text-white/60">
              Your Style. Your Beauty. Your Moment.
            </span>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Hero