import { ArrowUpRight, MessageCircle } from 'lucide-react'

const WHATSAPP_NUMBER = '27752605049'

const Footer = () => {
  const message = encodeURIComponent(
    "Hello Rose! I'd like to enquire about your hair services."
  )

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#352927] text-white">
      <div className="container py-16 md:py-20">

        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-3 md:gap-10">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-block">
              <h2 className="serif-font text-3xl tracking-wide">
                BRAIDS <span className="italic text-[#E8C5BD]">BY</span> ROSE
              </h2>

              <p className="mt-2 text-[9px] uppercase tracking-[4px] text-white/50">
                Hair Studio
              </p>
            </a>

            <p className="mt-6 max-w-[270px] text-[12px] leading-[2] text-white/55">
              Celebrating beauty, confidence and the little
              moments that make you feel like yourself.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[3px] text-[#E8C5BD]">
              Explore
            </h3>

            <div className="flex flex-col items-start gap-4 text-[12px] text-white/65">
              <a href="#home" className="transition-colors hover:text-white">
                Home
              </a>
              <a href="#hairstyles" className="transition-colors hover:text-white">
                Hairstyles
              </a>
              <a href="#services" className="transition-colors hover:text-white">
                Services
              </a>
              <a href="#about" className="transition-colors hover:text-white">
                About Rose
              </a>
              <a href="#gallery" className="transition-colors hover:text-white">
                Gallery
              </a>
              <a href="#contact" className="transition-colors hover:text-white">
                Contact
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[3px] text-[#E8C5BD]">
              Let's Talk Hair
            </h3>

            <p className="max-w-[250px] text-[12px] leading-[2] text-white/55">
              Have a look in mind? Get in touch and let's
              arrange your next hair appointment.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-[11px] text-white transition-all duration-300 hover:border-[#E8C5BD] hover:bg-[#E8C5BD] hover:text-[#352927]"
            >
              <MessageCircle size={15} />
              Contact Rose
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center md:flex-row md:text-left">
          <p className="text-[10px] tracking-wide text-white/40">
            © {currentYear} Braids by Rose. All rights reserved.
          </p>

          <a
            href="#home"
            className="serif-font text-sm italic text-[#E8C5BD] transition-colors hover:text-white"
          >
            Back to top ↑
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Rose on WhatsApp"
            className="text-white/50 transition-colors hover:text-[#E8C5BD]"
          >
            <MessageCircle size={18} />
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer