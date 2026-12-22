import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MessageCircle,
  Sparkles,
} from 'lucide-react'

const WHATSAPP_NUMBER = '27752605049'

const getLocalDate = () => {
  const today = new Date()
  const offset = today.getTimezoneOffset()
  return new Date(today.getTime() - offset * 60 * 1000)
    .toISOString()
    .split('T')[0]
}

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    length: '',
    date: '',
    time: '',
    notes: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const message = `
Hello Rose! I'd like to request an appointment at Braids by Rose.

CUSTOMER DETAILS
Name: ${formData.name}
Phone: ${formData.phone}

HAIRSTYLE DETAILS
Hairstyle: ${formData.service}
Preferred length: ${formData.length || 'Not specified'}

APPOINTMENT PREFERENCE
Preferred date: ${formData.date}
Preferred time: ${formData.time || 'Flexible'}

ADDITIONAL DETAILS
${formData.notes || 'None'}

Please let me know your availability and confirm the appointment details. Thank you!
    `.trim()

    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

    window.open(whatsappLink, '_blank', 'noopener,noreferrer')
  }

  const fieldClass =
    'mt-2.5 w-full rounded-xl border border-[#E9E1DD] bg-[#FFFFFF] px-4 py-4 text-[13px] text-[#352927] transition-all duration-300 placeholder:text-[#B5A8A3] hover:border-[#D8B9B2] focus:border-[#986B66] focus:ring-4 focus:ring-[#C18E88]/10'

  const labelClass =
    'block text-[10px] font-semibold uppercase tracking-[1.8px] text-[#65534F]'

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="section-padding bg-[#FBF8F6]"
    >
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left introduction */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pr-5"
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#C18E88]" />

              <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#986B66]">
                Your moment starts here
              </span>
            </div>

            <h2
              id="booking-heading"
              className="serif-font text-[42px] leading-[1.17] tracking-[-1.5px] text-[#352927] sm:text-5xl lg:text-[62px]"
            >
              A little time
              <br />
              for <span className="italic text-[#C18E88]">yourself.</span>
            </h2>

            <p className="mt-7 max-w-[410px] text-[13px] leading-[2.1] text-[#857773]">
              Ready for your next hairstyle? Whether you have a style
              in mind or need a little inspiration, Braids by Rose in
              Rondebult, Germiston would love to help you find your
              next look. Send an appointment request to get started.
            </p>

            <div className="mt-11 space-y-7">

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0DDD9] text-[#986B66]">
                  <CalendarDays size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="text-[12px] font-semibold text-[#352927]">
                    Choose your preferred date
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#857773]">
                    Tell us when you'd love to visit.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0DDD9] text-[#986B66]">
                  <MessageCircle size={18} strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="text-[12px] font-semibold text-[#352927]">
                    Connect directly with Rose
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#857773]">
                    Your request is sent through WhatsApp.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-12 border-t border-[#EAE1DD] pt-7">
              <p className="serif-font text-xl italic text-[#986B66]">
                Your hair. Your beauty. Your moment.
              </p>

              <p className="mt-2 text-[9px] uppercase tracking-[2px] text-[#A18D87]">
                Braids by Rose
              </p>
            </div>
          </motion.div>

          {/* Booking form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-[24px] border border-[#EFE7E3] bg-white p-6 shadow-[0_20px_60px_rgba(53,41,39,0.05)] sm:p-9 lg:p-11"
          >
            <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[2.5px] text-[#986B66]">
                  Appointment enquiry
                </span>

                <h3 className="serif-font text-3xl leading-tight text-[#352927]">
                  Book an appointment
                </h3>

                <p className="text-[12px] leading-relaxed text-[#A18D87]">
                  Please complete the details below.
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F8EFEC] text-[#986B66] sm:flex">
                <Sparkles size={20} strokeWidth={1.4} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and phone */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-name" className={labelClass}>
                    Full name *
                  </label>

                  <input
                    id="booking-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    maxLength={80}
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className={labelClass}>
                    Phone number *
                  </label>

                  <input
                    id="booking-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                    autoComplete="tel"
                    maxLength={25}
                    className={fieldClass}
                    required
                  />
                </div>
              </div>

              {/* Hairstyle */}
              <div>
                <label htmlFor="booking-service" className={labelClass}>
                  Select your hairstyle *
                </label>

                <select
                  id="booking-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={fieldClass}
                  required
                >
                  <option value="">Choose your hairstyle</option>
                  <option value="Normal Knotless Braids">
                    Normal Knotless Braids
                  </option>
                  <option value="Boho / Goddess Braids">
                    Boho / Goddess Braids
                  </option>
                  <option value="Island Twist">Island Twist</option>
                  <option value="Knotless Twist">Knotless Twist</option>
                  <option value="Straight Up">Straight Up</option>
                  <option value="Straight Back">Straight Back</option>
                  <option value="Fulani / Half Moon">
                    Fulani / Half Moon
                  </option>
                  <option value="Freehand Hairstyle">
                    Freehand Hairstyle
                  </option>
                </select>
              </div>

              {/* Preferred length */}
              <div>
                <label htmlFor="booking-length" className={labelClass}>
                  Preferred length
                </label>

                <select
                  id="booking-length"
                  name="length"
                  value={formData.length}
                  onChange={handleChange}
                  className={fieldClass}
                >
                  <option value="">Choose preferred length</option>
                  <option value="Short">Short</option>
                  <option value="Shoulder">Shoulder length</option>
                  <option value="Long">Long</option>
                  <option value="Waist">Waist length</option>
                  <option value="Knee">Knee length</option>
                  <option value="Not sure">Not sure yet</option>
                </select>
              </div>

              {/* Date and time */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="booking-date" className={labelClass}>
                    Preferred date *
                  </label>

                  <input
                    id="booking-date"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={getLocalDate()}
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="booking-time" className={labelClass}>
                    Preferred time
                  </label>

                  <div className="relative">
                    <Clock3
                      size={15}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#A18D87]"
                    />

                    <select
                      id="booking-time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`${fieldClass} pl-10`}
                    >
                      <option value="">I'm flexible</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Late afternoon">Late afternoon</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="booking-notes" className={labelClass}>
                  Tell us more{' '}
                  <span className="font-normal normal-case tracking-normal">
                    (optional)
                  </span>
                </label>

                <textarea
                  id="booking-notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  maxLength={500}
                  placeholder="Describe your preferred hairstyle or any special requests..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <div className="border-t border-[#F0EAE7] pt-6">
                <button
                  type="submit"
                  className="btn-primary group w-full"
                >
                  <MessageCircle size={17} aria-hidden="true" />

                  Send Appointment Request

                  <ArrowUpRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>

                <p className="mt-4 text-center text-[10px] leading-relaxed text-[#A18D87]">
                  Your request will open WhatsApp. Your appointment
                  is not confirmed until Rose responds and confirms
                  availability.
                </p>
              </div>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Booking