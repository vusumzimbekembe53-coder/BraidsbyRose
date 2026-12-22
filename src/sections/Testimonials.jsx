
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'AMANDA M.',
    detail: 'BRAIDING CLIENT',
    review:
      'I love how beautifully everything came together. The attention to detail and the final look made the experience feel special.',
  },
  {
    name: 'LERATO K.',
    detail: 'STYLING CLIENT',
    review:
      'Such a lovely hair experience. I felt comfortable throughout, and I absolutely loved how my hair turned out.',
  },
  {
    name: 'NOMSA P.',
    detail: 'BRAIDING CLIENT',
    review:
      'The finish was exactly the kind of look I wanted. Beautiful styling, a lovely atmosphere and so much attention to detail.',
  },
]

const Testimonials = () => {
  return (
    <section className="section-padding bg-[#FBF8F6]">
      <div className="container">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-[600px] text-center"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[4px] text-[#986B66]">
            The Braids by Rose Experience
          </span>

          <h2 className="serif-font mt-5 text-4xl leading-tight text-[#352927] md:text-5xl">
            A little love from
            <span className="italic text-[#C18E88]">
              {' '}our clients.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[420px] text-[13px] leading-[2] text-[#857773]">
            Beautiful hair is even better when the experience
            feels just as special.
          </p>
        </motion.div>

        {/* Testimonials */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="rounded-[22px] border border-[#EDE4E0] bg-white p-8 md:p-9"
            >
              <div className="mb-7 flex items-center justify-between">
                <div className="flex gap-1 text-[#C18E88]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={13}
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  ))}
                </div>

                <Quote
                  size={25}
                  strokeWidth={1}
                  className="text-[#E8C5BD]"
                />
              </div>

              <p className="min-h-[115px] text-[13px] leading-[2] text-[#655956]">
                “{item.review}”
              </p>

              <div className="mt-8 border-t border-[#F0EAE7] pt-6">
                <p className="text-[11px] font-semibold tracking-[1.5px] text-[#352927]">
                  {item.name}
                </p>

                <p className="mt-2 text-[9px] tracking-[2px] text-[#A18D87]">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-7 text-center text-[10px] text-[#A18D87]">
          Illustrative testimonials — replace with genuine client feedback before publishing.
        </p>
      </div>
    </section>
  )
}

export default Testimonials
