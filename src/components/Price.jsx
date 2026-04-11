import React from 'react'
import Footer from './Footer'

const Price = () => {
  const services = [
    {
      category: "Dry Massage Services",
      items: [
        { duration: "60 Minutes", price: "6000", note: "Happy Ending" },
        { duration: "90 Minutes", price: "8000", note: "Happy Ending" },
        { duration: "120 Minutes", price: "11000", note: "Happy Ending" }
      ]
    },
    {
      category: "Oil Massage Services",
      items: [
        { duration: "60 Minutes", price: "6000", note: "Happy Ending" },
        { duration: "90 Minutes", price: "8000", note: "Happy Ending" },
        { duration: "120 Minutes", price: "11000", note: "Happy Ending" }
      ]
    },
    {
      category: "Hot Oil Massage Services",
      items: [
        { duration: "60 Minutes", price: "6000", note: "Happy Ending" },
        { duration: "90 Minutes", price: "8500", note: "Happy Ending" },
        { duration: "120 Minutes", price: "12000", note: "Happy Ending" }
      ]
    },
    {
      category: "Deep Tissue Massage",
      items: [
        { duration: "60 Minutes", price: "6000", note: "Happy Ending" },
        { duration: "90 Minutes", price: "8500", note: "Happy Ending" },
        { duration: "120 Minutes", price: "10500", note: "Happy Ending" }
      ]
    },
    {
      category: "Nuru Massage Services",
      items: [
        { duration: "60 Minutes", price: "8500", note: "Happy Ending" },
        { duration: "90 Minutes", price: "10000", note: "Happy Ending" },
        { duration: "120 Minutes", price: "15000", note: "Happy Ending" }
      ]
    },
    {
      category: "Body To Body Massage",
      items: [
        { duration: "60 Minutes", price: "8500", note: "Happy Ending" },
        { duration: "90 Minutes", price: "12500", note: "Happy Ending" },
        { duration: "120 Minutes", price: "16000", note: "Happy Ending" }
      ]
    },
    {
      category: "Two Girls Massage",
      items: [
        { duration: "60 Minutes", price: "15000", note: "Happy Ending" },
        { duration: "90 Minutes", price: "20000", note: "Happy Ending" },
        { duration: "120 Minutes", price: "25000", note: "Happy Ending" }
      ]
    },
    {
      category: "Body Scrub Massage",
      items: [
        { duration: "60 Minutes", price: "15000", note: "Happy Ending" },
        { duration: "90 Minutes", price: "20000", note: "Happy Ending" },
        { duration: "120 Minutes", price: "25000", note: "Happy Ending" }
      ]
    }
  ]

  return (
    <div className="bg-white text-stone-800">
      <div className="max-w-6xl mx-auto py-20 px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#4a6741] mb-4">Service Menu</h1>
          <div className="w-24 h-px bg-[#b5a96e] mx-auto"></div>
          <p className="text-stone-500 text-sm mt-4">All services include Happy Ending</p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
          {services.map((service, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-bold mb-6 text-stone-400 uppercase tracking-widest text-sm border-b border-stone-100 pb-2">
                {service.category}
              </h2>
              <div className="space-y-5">
                {service.items.map((item, itemIdx) => (
                  <PriceItem 
                    key={itemIdx}
                    title={`${item.duration} | ${item.note}`}
                    price={item.price}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}

const PriceItem = ({ title, price }) => (
  <div className="flex justify-between items-baseline group cursor-default">
    <div>
      <h3 className="font-medium text-stone-700 group-hover:text-[#4a6741] transition-colors">{title}</h3>
    </div>
    <div className="flex-1 border-b border-dotted border-stone-200 mx-4 mb-1"></div>
    <span className="font-semibold text-stone-800">BDT {price}</span>
  </div>
)

export default Price