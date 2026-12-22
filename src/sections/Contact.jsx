import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
} from 'lucide-react'

const WHATSAPP_NUMBER = '27752605049'

const InstagramIcon = ({ size = 18 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const Contact = () => {
  const message = encodeURIComponent(
    "Hello Rose! I'd like to find out more about your hair services and availability."
  )

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`

  const locationLink =
    'https://www.google.com/maps/search/?api=1&query=Rondebult+Extension+2%2C+Germiston%2C+1401%2C+South+Africa'

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-padding bg-white"
    >
      <div className="container">

        <div className="grid items-center gap-16 md:grid-cols-2 md:gap-20">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[4px] text-[#986B66]">
              Let's Connect
            </span>

            <h2
              id="contact-heading"
              className="serif-font mt-6 text-5xl leading-[1.15] text-[#352927] md:text-6xl"
            >
              We'd love to
              <br />
              <span className="italic text-[#C18E88]">
                hear from you.
              </span>
            </h2>

            <p className="mt-7 max-w-[410px] text-[13px] leading-[2] text-[#857773]">
              Have a hairstyle in mind or need a little inspiration?
              Get in touch with Braids by Rose in Germiston and
              let's talk about your next look.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Braids by Rose on WhatsApp"
              className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#352927] px-8 py-5 text-[11px] font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#986B66]"
            >
              <MessageCircle size={17} aria-hidden="true" />

              Start a Conversation

              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Right contact card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[25px] bg-[#FBF8F6] p-8 md:p-12"
          >
            <div className="mb-10">
              <span className="text-[10px] uppercase tracking-[3px] text-[#A18D87]">
                Get in touch
              </span>

              <h3 className="serif-font mt-3 text-3xl text-[#352927]">
                Contact Details
              </h3>
            </div>

            <div className="space-y-9">

              {/* WhatsApp */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0DDD9] text-[#986B66]">
                  <MessageCircle size={18} aria-hidden="true" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[2px] text-[#A18D87]">
                    WhatsApp
                  </p>

                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-[14px] font-medium text-[#352927] transition-colors hover:text-[#986B66]"
                  >
                    +27 75 260 5049
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0DDD9] text-[#986B66]">
                  <MapPin size={18} aria-hidden="true" />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[2px] text-[#A18D87]">
                    Location
                  </p>

                  <a
                    href={locationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-[14px] font-medium text-[#352927] transition-colors hover:text-[#986B66]"
                  >
                    Rondebult Extension 2
                    <br />
                    Germiston, Gauteng 1401
                  </a>

                  <p className="mt-2 text-[11px] leading-[1.8] text-[#A18D87]">
                    Please confirm the exact appointment location
                    with Rose before visiting.
                  </p>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-start gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0DDD9] text-[#986B66]">
                  <InstagramIcon size={18} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[2px] text-[#A18D87]">
                    Social Media
                  </p>

                  <p className="mt-2 text-[14px] font-medium text-[#352927]">
                    Instagram
                  </p>

                  <p className="mt-2 text-[11px] text-[#A18D87]">
                    Ask Rose for her Instagram profile.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Contact