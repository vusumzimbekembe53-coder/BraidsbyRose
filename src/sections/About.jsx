import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import aboutImage from '../assets/8.jpeg'

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-padding overflow-hidden bg-[#FBF8F6]"
    >
      <div className="container grid items-center gap-16 lg:grid-cols-2 lg:gap-24">

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[180px_180px_24px_24px] bg-[#F0DDD9]">
            <img
              src={aboutImage}
              alt="Braided hairstyle created by Braids by Rose in Germiston"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Decorative detail */}
          <div className="absolute -bottom-8 -right-5 hidden rounded-full bg-[#E8C5BD] px-9 py-8 text-center shadow-sm md:block">
            <span className="serif-font block text-2xl italic text-[#754F49]">
              By Rose
            </span>

            <span className="mt-2 block text-[8px] tracking-[2px] text-[#754F49]">
              BRAID STYLIST
            </span>
          </div>
        </motion.div>

        {/* Content */}
        <div className="py-4">

          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-semibold uppercase tracking-[4px] text-[#B58C78]"
          >
            A little about Rose
          </motion.span>

          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="serif-font mt-7 text-4xl font-medium leading-[1.25] text-[#352927] md:text-5xl"
          >
            Every braid tells
            <br />
            <span className="italic text-[#C18E88]">
              its own story.
            </span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 space-y-5 text-[13px] leading-[2] text-[#857773]"
          >
            <p>
              Welcome to Braids by Rose, where creativity,
              personal style and beautiful braiding come together.
              Based in Rondebult, Germiston, Rose offers
              hairstyles designed to help you feel confident
              and express your individuality.
            </p>

            <p>
              From classic straight-back styles to elegant
              knotless braids, Boho and Goddess braids,
              Fulani-inspired looks and creative freehand
              hairstyles, there's a style for every occasion.
            </p>

            <p>
              Whether you're looking for a fresh everyday
              hairstyle or something special for your next
              occasion, Braids by Rose is here to help you
              find a look you'll love.
            </p>
          </motion.div>

          <motion.a
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            href="#booking"
            aria-label="Book a hairstyle with Braids by Rose"
            className="btn-primary group mt-10"
          >
            Book Your Hairstyle

            <ArrowUpRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </motion.a>

        </div>
      </div>
    </section>
  )
}

export default About