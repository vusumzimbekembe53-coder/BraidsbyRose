
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'

const WHATSAPP_NUMBER = '27752605049'

const services = [
  {
    number: '01',
    name: 'Knotless Braids',
    description:
      'Beautiful, lightweight knotless braids for a neat and elegant protective style.',
    prices: [
      'Shoulder — R160',
      'Waist — R200',
      'Knee — R300',
    ],
  },
  {
    number: '02',
    name: 'Boho / Goddess Braids',
    description:
      'Soft, flowing goddess braids that bring a touch of effortless beauty to your look.',
    prices: [
      'Shoulder — R200',
      'Waist — R250',
      'Knee — R350',
    ],
  },
  {
    number: '03',
    name: 'Island Twist',
    description:
      'Stylish island twists designed to give your hair a beautiful, distinctive finish.',
    prices: [
      'Shoulder — R200',
      'Waist — R250',
      'Knee — R350',
    ],
  },
  {
    number: '04',
    name: 'Knotless Twist',
    description:
      'A neat and versatile twist style with a beautiful protective finish.',
    prices: [
      'Waist — R250',
      'Knee — R300',
    ],
  },
  {
    number: '05',
    name: 'Straight Up & Straight Back',
    description:
      'Clean, classic straight-up and straight-back hairstyles for a polished look.',
    prices: [
      'Straight Up Short — R150',
      'Straight Up Long — R180',
      'Straight Back Short — R130',
      'Straight Back Long — R160',
    ],
  },
  {
    number: '06',
    name: 'Fulani / Half Moon',
    description:
      'Beautifully detailed Fulani and half-moon hairstyles with a distinctive finish.',
    prices: [
      'Short — R200',
      'Long — R250',
    ],
  },
  {
    number: '07',
    name: 'Freehand Hairstyles',
    description:
      'Creative freehand hairstyles styled with care and attention to detail.',
    prices: ['R80'],
  },
]

const Services = () => {
  const getBookingLink = (serviceName) => {
    const message = encodeURIComponent(
      `Hello Rose! I'd like to enquire about ${serviceName}. Could you please share more details and available booking times?`
    )

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
  }

  return (
    <section id="services" className="section-padding bg-[#F0E7E2]">
      <div className="container">

        {/* Heading */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-semibold uppercase tracking-[4px] text-[#986B66]"
          >
            The Braids by Rose experience
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="serif-font mt-5 text-4xl font-medium text-[#352927] md:text-5xl"
          >
            A style for every
            <span className="italic text-[#C18E88]"> occasion.</span>
          </motion.h2>

          <p className="mx-auto mt-5 max-w-[460px] text-[13px] leading-7 text-[#857773]">
            From timeless classics to beautiful protective styles,
            find the look that makes you feel your best.
          </p>
        </div>

        {/* Services */}
        <div className="mx-auto max-w-[900px]">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group grid gap-5 border-b border-[#DCC9C1] py-9 md:grid-cols-[60px_1fr_auto] md:items-center"
            >
              <span className="text-[11px] tracking-[2px] text-[#B58C78]">
                {service.number}
              </span>

              <div>
                <h3 className="serif-font text-2xl font-medium text-[#352927] transition-colors group-hover:text-[#986B66] md:text-3xl">
                  {service.name}
                </h3>

                <p className="mt-3 max-w-[460px] text-[12px] leading-6 text-[#857773]">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {service.prices.map((price) => (
                    <span
                      key={price}
                      className="text-[11px] tracking-wide text-[#986B66]"
                    >
                      {price}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end md:justify-center">
                <a
                  href={getBookingLink(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${service.name} on WhatsApp`}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9ACA2] text-[#352927] transition-all duration-300 hover:bg-[#352927] hover:text-white"
                >
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 flex items-center justify-center gap-3 text-center">
          <Sparkles size={15} className="text-[#986B66]" />
          <p className="text-[11px] leading-6 text-[#857773]">
            Prices are based on the selected style and length.
            Contact Rose to confirm your preferred hairstyle.
          </p>
        </div>

        {/* WhatsApp CTA */}
        <div className="mt-10 flex justify-center">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "Hello Rose! I'd like to enquire about your hairstyles and pricing."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-full bg-[#352927] px-8 py-4 text-[11px] font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#986B66]"
          >
            Enquire About Our Services
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default Services
