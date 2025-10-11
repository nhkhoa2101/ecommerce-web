import React, { useEffect, useState } from 'react'
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa6'
import testData from './data/testData'

const TestFunc = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [activeTab, setActiveTab] = useState('vitamins') // State for tab switching
  const itemsPerView = 5 // Number of items to display at a time

  const pillCategory = testData[activeTab] // Active category of pills

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex + itemsPerView >= pillCategory.length ? 0 : prevIndex + itemsPerView))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? pillCategory.length - itemsPerView : prevIndex - itemsPerView))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  // Auto-slide functionality
  useEffect(() => {
    const autoSlide = setInterval(() => {
      nextSlide()
    }, 8000) // Auto-slide every 8 seconds

    return () => clearInterval(autoSlide) // Cleanup on component unmount
  }, [activeTab, currentIndex])

  // Get a representative image for the selected tab/category
  const getTabImage = () => {
    if (activeTab === 'vitamins')
      return 'https://cdnv2.tgdd.vn/mwg-static/common/Campaign/50/49/50491108c4669855bca6a384260b99bc.png' // Replace with your actual image path
    if (activeTab === 'antibiotics')
      return 'https://cdnv2.tgdd.vn/mwg-static/common/Campaign/01/95/01953c3196381f80eb5b967c1657ad79.png' // Replace with your actual image path
    // Add more conditions if you have more categories
    return 'https://cdnv2.tgdd.vn/mwg-static/common/Campaign/50/49/50491108c4669855bca6a384260b99bc.png' // A fallback image
  }

  return (
    <div className="w-full  flex flex-col">
      

      {/* Tab Buttons */}
      <div className="flex justify-center space-x-4 mb-4">
          <button
            className={`py-2 px-4 rounded ${
              activeTab === 'vitamins' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
            }`}
            onClick={() => setActiveTab('vitamins')}
          >
            Vitamins
          </button>
          <button
            className={`py-2 px-4 rounded ${
              activeTab === 'antibiotics' ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
            }`}
            onClick={() => setActiveTab('antibiotics')}
          >
            Antibiotics
          </button>
          {/* Add more tab buttons for other categories if necessary */}
        </div>

      {/* Right-side with Carousel and Tabs */}
      <div className="flex flex-row bg-green-500">
        {/* Left-side Image */}
      <div className=" p-4 w-[20%]">
        <img src={getTabImage()} alt={`${activeTab} Image`} className="w-full h-full object-cover rounded-lg" />
      </div>

        {/* Carousel */}
        <div className="relative w-[80%] h-full p-2">
          <div className="overflow-hidden rounded-lg">
            <div
              className="flex transition-transform duration-1000"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                width: `${pillCategory.length * 10}%`, // Adjust width for all items
              }}
            >
              {pillCategory.map(pill => (
                <div key={pill.id} className="w-1/5 flex-shrink-0 p-2">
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

          {/* Left arrow button */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-0 transform -translate-y-1/2 p-4 text-sm bg-white text-gray-600 shadow-md rounded-full"
          >
            <FaChevronLeft />
          </button>

          {/* Right arrow button */}
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-0 transform -translate-y-1/2 p-4 text-sm bg-white text-gray-600 shadow-md rounded-full"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </div>
  )
}

// Check check

export default TestFunc
