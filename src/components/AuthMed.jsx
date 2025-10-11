import React, { useEffect, useState } from 'react'
import { FaChevronRight, FaChevronLeft } from 'react-icons/fa6'
import { FiChevronRight } from 'react-icons/fi'
import familyPill from '../components/data/familyPill' // import familyPill data
import testData2 from './data/testData2' // import testData for pills

const AuthMed = () => {
  const [activeTab, setActiveTab] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const itemsPerView = 5 // Number of items to display at a time

  const pillCategory = testData2[familyPill[activeTab].title] // Active category of pills based on active tab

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
  return (
    <div className="w-full flex justify-center items-center mt-5">
      <div className="w-[80%] bg-white flex flex-col justify-center items-start p-4">
        {/* Tab Buttons */}
        <div className="flex flex-row justify-between items-center w-full">
          <div>
            <p className="font-bold text-lg">Dược mỹ phẩm chính hãng</p>
          </div>
          <div className="flex border-gray-300 mb-4 space-x-4">
            {familyPill.map(pill => (
              <div
                key={pill.id}
                onClick={() => setActiveTab(pill.id)}
                className={`transition-colors duration-200 hover:cursor-pointer rounded-full p-2 text-sm ${
                  activeTab === pill.id
                    ? 'border-[1px] border-green-500 text-green-600'
                    : 'text-gray-600 border-[1px] border-gray-300'
                }`}
              >
                <div>{pill.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Content */}
        <div className="relative w-full h-full p-2">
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

        <div className="w-full">
          <div className="flex flex-row justify-center items-center hover:cursor-pointer text-green-500">
            <p>
              <span>Xem tất cả</span> <span className="font-bold">Dược mỹ phẩm chính hãng</span>{' '}
            </p>
            <div className="text-lg">
              <FiChevronRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthMed
