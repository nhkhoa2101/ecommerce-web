import React, { useEffect, useState } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { FaChevronRight } from 'react-icons/fa6'
import { FaChevronLeft } from 'react-icons/fa6'

const CarouselHome = () => {
  const showImageCount = () => {
    return `${currentIndex + 1} | ${images.length}`
  }

  const images = [
    'https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/6b/7b/6b7be1e5700c2079e420041dd352e30c.jpg',
    'https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/53/fe/53fed4f790f9404b6623961ce7fff01b.jpg',
    'https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/1c/a5/1ca5886cd675656cabef75375735141a.jpg',
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }
  useEffect(() => {
    const autoSlide = setInterval(() => {
      nextSlide()
    }, 3000) // Auto-slide every 3 seconds

    return () => clearInterval(autoSlide)
  }, [])
  return (
    <div className="relative w-full">
      <div className="overflow-hidden rounded-lg">
        <div
          className="flex transition-transform duration-200 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {images.map((image, index) => (
            <img key={index} src={image} alt="Carousel" className="w-full object-cover" />
          ))}
        </div>
      </div>
      <div className="flex flex-row justify-start items-center absolute bottom-2 left-2 bg-black bg-opacity-50 hover:bg-opacity-70 rounded-full text-sm text-white space-x-1">
        <div
          onClick={prevSlide}
          className=" transform  text-white hover:bg-black bg-opacity-50 hover:cursor-pointer w-full rounded-l-full p-1"
        >
          <div>
            <FaChevronLeft />
          </div>
        </div>
        {/* <div className=" text-white w-full">{showImageCount()}</div> */}
        <div className="flex flex-row space-x-2 w-full">
          <div>{currentIndex + 1}</div>
          <div>
            |
          </div>
          <div>{images.length}</div>
        </div>
        <div
          onClick={nextSlide}
          className=" transform  text-white hover:bg-black bg-opacity-50 hover:cursor-pointer w-full rounded-r-full p-1"
        >
          <div>
            <FaChevronRight />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CarouselHome
