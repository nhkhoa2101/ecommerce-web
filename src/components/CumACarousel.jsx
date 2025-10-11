import React, { useState, useEffect } from 'react'
import pills from './data/pills' // Import your pills data
import { FaChevronRight } from 'react-icons/fa6'
import { FaChevronLeft } from 'react-icons/fa6'

const CumACarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const itemsPerView = 5 // Number of items to display at a time

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex + itemsPerView >= pills.length ? 0 : prevIndex + itemsPerView))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? pills.length - itemsPerView : prevIndex - itemsPerView))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  // Auto-slide functionality
  useEffect(() => {
    const autoSlide = setInterval(() => {
      nextSlide()
    }, 8000) // Auto-slide every 3 seconds

    return () => clearInterval(autoSlide) // Cleanup on component unmount
  }, [])

  return (
    <div className="relative w-full h-full p-2">
      <div className="overflow-hidden rounded-lg">
        <div
          className="flex transition-transform duration-1000"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            width: `${pills.length * 10}%`, // Adjust the width for all items
          }}
        >
          {pills.map(pill => (
            <div
              key={pill.id}
              className="w-1/5 flex-shrink-0 p-2" // 1/5 width for each pill to display 5 per view
            >
              <div className="border rounded-lg p-4 bg-white">
                <img src={pill.image} alt={pill.name} className="w-full h-full object-cover mb-4 rounded-lg" />
                <p className="text-lg font-semibold">{pill.name}</p>
                <p className="text-red-500 font-bold">{pill.price}</p>
                <p className="text-sm text-gray-500 mb-2">{pill.description}</p>
                <p className="text-xs text-gray-600 mb-2">{pill.unitPrice}</p>
                <button className="bg-green-500 text-white px-4 py-2 rounded">Thêm vào giỏ thuốc</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-0 transform -translate-y-1/2 p-4 text-sm bg-white text-gray-600 shadow-md rounded-full"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 p-4 text-sm bg-white text-gray-600 shadow-md rounded-full"
      >
        <FaChevronRight />
      </button>
    </div>
  )
}

export default CumACarousel
