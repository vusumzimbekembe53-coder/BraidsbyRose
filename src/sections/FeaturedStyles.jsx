import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import style1 from '../assets/1.jpeg'
import style2 from '../assets/2.jpeg'
import style3 from '../assets/3.jpeg'

const WHATSAPP_NUMBER = '27752605049'

const hairstyles = [
  {
    number: '01',
    name: 'Knotless Braids',
    category: 'TIMELESS BEAUTY',
    image: style1,
    alt: 'Knotless protective braids hairstyle by Braids by Rose in Germiston, Johannesburg',
    description:
      'Lightweight, beautiful and effortlessly stylish protective braids.',
  },
  {
    number: '02',
    name: 'Boho / Goddess Braids',
    category: 'SOFT & ELEGANT',
    image: style2,
    alt: 'Boho goddess braids with a soft, flowing finish by Braids by Rose',
    description:
      'Flowing goddess braids for a soft, feminine and beautiful finish.',
  },
  {
    number: '03',
    name: 'Fulani / Half Moon',
    category: 'SIGNATURE STYLE',
    image: style3,
    alt: 'Fulani half moon braided hairstyle by Braids by Rose in Germiston',
    description:
      'Beautifully detailed hairstyles that make every look memorable.',
  },
]

const FeaturedStyles = () => {
  const getBookingLink = (styleName) => {
    const message = encodeURIComponent(
      `Hello Rose! I'm interested in booking ${styleName}. Please share your available dates, times and pricing.`
    )

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
  }

  return (
    <section
      id="hairstyles"
      className="section-padding bg-[#FBF8F6]"
    >
      <div className="container">

        {/* Section heading */}
        <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-semibold uppercase tracking-[4px] text-[#B58C78]"
            >
              A little inspiration
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="serif-font mt-5 text-4xl font-medium leading-tight text-[#352927] md:text-5xl"
            >
              Find your next
              <br />
              <span className="italic text-[#C18E88]">
                beautiful look.
              </span>
            </motion.h2>
          </div>

          <p className="max-w-[350px] text-[13px] leading-[2] text-[#857773]">
            From everyday elegance to special occasion styles,
            discover inspiration for your next hair transformation.
          </p>
        </div>

        {/* Hairstyle cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {hairstyles.map((style, index) => (
            <motion.article
              key={style.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[#F0DDD9]">
                <img
                  src={style.image}
                  alt={style.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 rounded-full bg-[#FBF8F6]/90 px-4 py-2 text-[9px] font-semibold tracking-[2px] text-[#986B66]">
                  {style.category}
                </span>

                <a
                  href={getBookingLink(style.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${style.name} on WhatsApp`}
                  className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF8F6] text-[#352927] transition-all duration-300 hover:bg-[#E8C5BD]"
                >
                  <ArrowUpRight size={19} />
                </a>
              </div>

              <div className="flex items-start justify-between gap-4 pt-6">
                <div>
                  <span className="text-[10px] tracking-[2px] text-[#B58C78]">
                    {style.number}
                  </span>

                  <h3 className="serif-font mt-2 text-2xl font-medium text-[#352927]">
                    {style.name}
                  </h3>

                  <p className="mt-2 text-[12px] leading-6 text-[#857773]">
                    {style.description}
                  </p>

                  <a
                    href={getBookingLink(style.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#986B66] transition-colors hover:text-[#352927]"
                  >
                    Book this style
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View all */}
        <div className="mt-16 flex justify-center">
          <a
            href="#gallery"
            className="group flex items-center gap-4 rounded-full border border-[#DCC9C1] px-8 py-4 text-[11px] font-semibold tracking-wide text-[#352927] transition-all duration-300 hover:border-[#352927] hover:bg-[#352927] hover:text-white"
          >
            Explore Our Gallery
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

      </div>
    </section>
  )
}

export default FeaturedStyles