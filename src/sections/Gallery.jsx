import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import image4 from '../assets/4.jpeg'
import image5 from '../assets/5.jpeg'
import image6 from '../assets/6.jpeg'
import image7 from '../assets/11.jpeg'

const WHATSAPP_NUMBER = '27752605049'

const galleryImages = [
  {
    image: image4,
    name: 'Knotless Braids',
    category: 'TIMELESS BEAUTY',
    alt: 'Knotless braids hairstyle inspiration at Braids by Rose, Germiston',
  },
  {
    image: image5,
    name: 'Boho / Goddess',
    category: 'SOFT & ELEGANT',
    alt: 'Boho goddess braids with flowing detail by Braids by Rose',
  },
  {
    image: image6,
    name: 'Island Twist',
    category: 'PROTECTIVE STYLING',
    alt: 'Island twist protective hairstyle inspiration in Germiston, Gauteng',
  },
  {
    image: image7,
    name: 'Fulani / Half Moon',
    category: 'SIGNATURE STYLES',
    alt: 'Fulani half moon braided hairstyle by Braids by Rose',
  },
]

const Gallery = () => {
  const getBookingLink = (styleName) => {
    const message = encodeURIComponent(
      `Hello Rose! I saw ${styleName} in your gallery and would love to enquire about getting this hairstyle. Please share your pricing and available booking dates.`
    )

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
  }

  return (
    <section
      id="gallery"
      className="section-padding bg-[#FBF8F6]"
    >
      <div className="container">

        {/* Heading */}
        <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[4px] text-[#B58C78]">
              The Braids by Rose collection
            </span>

            <h2 className="serif-font mt-5 text-4xl font-medium leading-tight text-[#352927] md:text-5xl">
              A little more
              <br />
              <span className="italic text-[#C18E88]">
                hair inspiration.
              </span>
            </h2>
          </div>

          <p className="max-w-[350px] text-[13px] leading-[2] text-[#857773]">
            Every look tells a story. Explore our collection
            and find a style that feels like you.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {galleryImages.map((item, index) => (
            <motion.a
              key={item.name}
              href={getBookingLink(item.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${item.name} on WhatsApp`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className={`group relative overflow-hidden rounded-[20px] bg-[#F0DDD9] ${
                index % 2 === 1 ? 'md:mt-12' : ''
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#241B19]/75 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute bottom-0 left-0 w-full p-4 md:p-5">
                <span className="text-[8px] font-medium tracking-[2px] text-[#E8C5BD]">
                  {item.category}
                </span>

                <div className="mt-2 flex items-center justify-between gap-2">
                  <h3 className="serif-font text-lg text-white md:text-xl">
                    {item.name}
                  </h3>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors group-hover:bg-[#E8C5BD] group-hover:text-[#352927]">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-16 text-center">
          <p className="serif-font text-xl italic text-[#857773]">
            Found a look you love?
          </p>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello Rose! I'd love to book a hairstyle I saw in your gallery."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-4 rounded-full border border-[#DCC9C1] px-8 py-4 text-[11px] font-semibold tracking-wide text-[#352927] transition-all duration-300 hover:border-[#352927] hover:bg-[#352927] hover:text-white"
          >
            Let's Make It Yours
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Gallery