import React, { useState } from 'react'

const ContactUs = () => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const sendWhatsAppMessage = () => {
    // Clear previous error
    setError('')

    // Validation: all fields must be filled
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all fields before sending.')
      return
    }

    // Optional: basic email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    // Format phone number
    const rawNumber = "01614326888"
    let formattedNumber = rawNumber.replace(/\D/g, '')
    if (formattedNumber.startsWith('0')) {
      formattedNumber = '880' + formattedNumber.substring(1)
    }

    const fullName = `${firstName} ${lastName}`.trim()
    const messageBody = `Hello Serenity Spa,%0A%0AName: ${fullName}%0AEmail: ${email}%0AMessage: ${message}`
    const whatsappUrl = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(messageBody)}`
    
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center py-12 px-6">
      <div className="max-w-5xl w-full grid md:grid-cols-2 bg-white shadow-2xl overflow-hidden rounded-sm">
        
        {/* Info Side */}
        <div className="bg-[#4a6741] p-12 text-white flex flex-col justify-center">
          <h1 className="display text-4xl font-bold mb-8">Get in Touch</h1>
          <div className="space-y-8">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2">Location</h4>
              <p className="font-light">123 Tranquility Lane, Zen Valley<br />California, 90210</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2">Reservations</h4>
              <p className="font-light">+1 (555) 0123 4567<br />hello@serenityspa.com</p>
            </div>
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/60 mb-2">Hours</h4>
              <p className="font-light">Mon - Fri: 09:00 - 21:00<br />Sat - Sun: 10:00 - 18:00</p>
            </div>
          </div>
        </div>

        {/* Form Side */}
        <div className="p-12">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">First Name *</label>
                <input 
                  type="text" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" 
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Last Name *</label>
                <input 
                  type="text" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" 
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Email Address *</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent" 
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-stone-400 block mb-2">Message *</label>
              <textarea 
                rows={4} 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border-b border-stone-200 py-2 focus:border-[#4a6741] outline-none transition-colors bg-transparent resize-none"
              ></textarea>
            </div>
            
            {error && (
              <div className="text-red-600 text-xs text-center bg-red-50 py-2 rounded">
                {error}
              </div>
            )}
            
            <button 
              type="button" 
              onClick={sendWhatsAppMessage}
              className="w-full bg-[#4a6741] text-white text-[11px] uppercase tracking-[0.2em] py-4 hover:bg-[#3a5334] transition-colors font-medium flex items-center justify-center gap-2"
            >
              <span>Send Message</span>
              <span>💬</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  )
}

export default ContactUs