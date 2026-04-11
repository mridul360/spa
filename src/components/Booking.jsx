import React, { useState } from 'react'
import Footer from './Footer'

const BookingPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [specialRequests, setSpecialRequests] = useState('')
  const [error, setError] = useState('')
  const [isServicePickerOpen, setIsServicePickerOpen] = useState(false)

  const services = [
    { value: 'Dry Massage - 60 min (Happy Ending)', label: 'Dry Massage – 60 min | Happy Ending – BDT 6000' },
    { value: 'Dry Massage - 90 min (Happy Ending)', label: 'Dry Massage – 90 min | Happy Ending – BDT 8000' },
    { value: 'Dry Massage - 120 min (Happy Ending)', label: 'Dry Massage – 120 min | Happy Ending – BDT 11000' },
    { value: 'Oil Massage - 60 min (Happy Ending)', label: 'Oil Massage – 60 min | Happy Ending – BDT 6000' },
    { value: 'Oil Massage - 90 min (Happy Ending)', label: 'Oil Massage – 90 min | Happy Ending – BDT 8000' },
    { value: 'Oil Massage - 120 min (Happy Ending)', label: 'Oil Massage – 120 min | Happy Ending – BDT 11000' },
    { value: 'Hot Oil Massage - 60 min (Happy Ending)', label: 'Hot Oil Massage – 60 min | Happy Ending – BDT 6000' },
    { value: 'Hot Oil Massage - 90 min (Happy Ending)', label: 'Hot Oil Massage – 90 min | Happy Ending – BDT 8500' },
    { value: 'Hot Oil Massage - 120 min (Happy Ending)', label: 'Hot Oil Massage – 120 min | Happy Ending – BDT 12000' },
    { value: 'Deep Tissue Massage - 60 min (Happy Ending)', label: 'Deep Tissue Massage – 60 min | Happy Ending – BDT 6000' },
    { value: 'Deep Tissue Massage - 90 min (Happy Ending)', label: 'Deep Tissue Massage – 90 min | Happy Ending – BDT 8500' },
    { value: 'Deep Tissue Massage - 120 min (Happy Ending)', label: 'Deep Tissue Massage – 120 min | Happy Ending – BDT 10500' },
    { value: 'Nuru Massage - 60 min (Happy Ending)', label: 'Nuru Massage – 60 min | Happy Ending – BDT 8500' },
    { value: 'Nuru Massage - 90 min (Happy Ending)', label: 'Nuru Massage – 90 min | Happy Ending – BDT 10000' },
    { value: 'Nuru Massage - 120 min (Happy Ending)', label: 'Nuru Massage – 120 min | Happy Ending – BDT 15000' },
    { value: 'Body To Body Massage - 60 min (Happy Ending)', label: 'Body To Body Massage – 60 min | Happy Ending – BDT 8500' },
    { value: 'Body To Body Massage - 90 min (Happy Ending)', label: 'Body To Body Massage – 90 min | Happy Ending – BDT 12500' },
    { value: 'Body To Body Massage - 120 min (Happy Ending)', label: 'Body To Body Massage – 120 min | Happy Ending – BDT 16000' },
    { value: 'Two Girls Massage - 60 min (Happy Ending)', label: 'Two Girls Massage – 60 min | Happy Ending – BDT 15000' },
    { value: 'Two Girls Massage - 90 min (Happy Ending)', label: 'Two Girls Massage – 90 min | Happy Ending – BDT 20000' },
    { value: 'Two Girls Massage - 120 min (Happy Ending)', label: 'Two Girls Massage – 120 min | Happy Ending – BDT 25000' },
    { value: 'Body Scrub Massage - 60 min (Happy Ending)', label: 'Body Scrub Massage – 60 min | Happy Ending – BDT 15000' },
    { value: 'Body Scrub Massage - 90 min (Happy Ending)', label: 'Body Scrub Massage – 90 min | Happy Ending – BDT 20000' },
    { value: 'Body Scrub Massage - 120 min (Happy Ending)', label: 'Body Scrub Massage – 120 min | Happy Ending – BDT 25000' }
  ]

  const selectedServiceLabel = services.find(s => s.value === service)?.label || 'Select a service'

  const sendWhatsAppBooking = () => {
    setError('')
    if (!name.trim() || !email.trim() || !phone.trim() || !service || !date || !time) {
      setError('Please fill in all required fields (*).')
      return
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    const phoneDigits = phone.replace(/\D/g, '')
    if (phoneDigits.length < 10) {
      setError('Please enter a valid phone number (at least 10 digits).')
      return
    }
    const whatsappNumber = "8801335350715"
    const bookingMessage = `
🕉️ NEW BOOKING REQUEST 🕉️

Name: ${name.trim()}
Email: ${email.trim()}
Phone: ${phone.trim()}

Service: ${selectedServiceLabel}
Date: ${date}
Time: ${time}

Special Requests: ${specialRequests.trim() || 'None'}

Please confirm availability.
    `.trim()
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`
    window.open(whatsappUrl, '_blank')
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center py-12 px-6">
        <div className="max-w-6xl w-full grid md:grid-cols-2 bg-white shadow-2xl overflow-hidden rounded-sm">
        {/* Left side – Info (unchanged) */}
        <div className="bg-[#4a6741] p-8 md:p-12 text-white flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-6">Book a Moment of <br />Pure Serenity</h1>
            <p className="text-white/80 text-sm mb-8 leading-relaxed">
              Reserve your spa experience below. We'll confirm your booking within 2 hours via WhatsApp.
            </p>
            <div className="space-y-6">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2">Our Promise</h4>
                <ul className="text-sm space-y-2 text-white/80">
                  <li>✓ Premium quality massage services</li>
                  <li>✓ Private & comfortable rooms</li>
                  <li>✓ Professional therapists</li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2">Cancellation Policy</h4>
                <p className="text-sm text-white/80">Please cancel at least 2 hours in advance.</p>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2">Hours</h4>
                <p className="text-sm text-white/80">Open Daily: 10:00 AM – 12:00 AM</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/20 text-xs text-white/50">
            <p>📍 Gulshan Road-2, Dhaka, Bangladesh</p>
          </div>
        </div>

        {/* Right side – Booking Form */}
        <div className="p-8 md:p-12">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Full Name *</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Email *</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Phone *</label>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" />
              </div>
            </div>

            {/* Custom responsive service picker */}
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Select Service *</label>
              <button
                type="button"
                onClick={() => setIsServicePickerOpen(true)}
                className="w-full text-left border-b border-stone-200 py-3 md:py-2 focus:border-[#4a6741] outline-none transition-colors text-stone-700 flex justify-between items-center"
              >
                <span className={service ? 'text-stone-800' : 'text-stone-400'}>
                  {selectedServiceLabel}
                </span>
                <svg className="w-4 h-4 fill-current text-stone-400" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </button>
            </div>

            {/* Modal / Drawer for service selection */}
            {isServicePickerOpen && (
              <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/50 transition-all" onClick={() => setIsServicePickerOpen(false)}>
                <div className="bg-white w-full md:max-w-md md:rounded-xl max-h-[80vh] overflow-y-auto rounded-t-2xl" onClick={(e) => e.stopPropagation()}>
                  <div className="sticky top-0 bg-white p-4 border-b border-stone-100 flex justify-between items-center">
                    <h3 className="font-semibold text-stone-800">Choose a service</h3>
                    <button onClick={() => setIsServicePickerOpen(false)} className="text-stone-400 hover:text-stone-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="divide-y divide-stone-50">
                    {services.map((s) => (
                      <button
                        key={s.value}
                        type="button"
                        onClick={() => {
                          setService(s.value)
                          setIsServicePickerOpen(false)
                        }}
                        className={`w-full text-left px-4 py-3 hover:bg-stone-50 transition-colors ${
                          service === s.value ? 'bg-stone-50 text-[#4a6741] font-medium' : 'text-stone-700'
                        }`}
                      >
                        <span className="text-sm md:text-base break-words">{s.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Preferred Date *</label>
                <input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Preferred Time *</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" />
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Special Requests (optional)</label>
              <textarea rows={3} value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent resize-none" placeholder="Any preferences or notes..." />
            </div>

            {error && <div className="text-red-600 text-xs text-center bg-red-50 py-2 rounded">{error}</div>}
            <button type="button" onClick={sendWhatsAppBooking} className="w-full bg-[#4a6741] text-white text-[11px] uppercase tracking-[0.2em] py-4 hover:bg-[#3a5334] transition-colors font-medium flex items-center justify-center gap-2">
              <span>Request Booking</span>
              <span>📅</span>
            </button>
            <p className="text-center text-[10px] text-stone-400 mt-3">You will be redirected to WhatsApp to confirm your booking.</p>
          </form>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  )
}

export default BookingPage