import React, { useState } from 'react'
import news from '../components/data/news'
import articles from '../components/data/articles'
import { FaChevronDown } from 'react-icons/fa'

const ContentHealth = () => {
  const [visibleCount, setVisibleCount] = useState(21) // Initially show 5 products
  const [visibleCount2, setVisibleCount2] = useState(3) // Initially show 5 products

  const hiddenCount = articles.length - visibleCount
  const hiddenCount2 = news.length - visibleCount2

  const showMoreProducts = () => {
    setVisibleCount(prevCount => prevCount + 6) // Increment by 5
  }

  const showMoreProducts2 = () => {
    setVisibleCount2(prevCount => prevCount + 6) // Show 5 more products on click
  }

  return (
    <div className="w-full flex-col justify-center items-center flex space-y-6">
      <div className="w-full flex flex-col justify-center items-center space-y-4">
        <div className="flex justify-start items-center w-[80%] mt-5">
          <p className="font-bold text-2xl">Góc sức khỏe</p>
        </div>
        <div className="grid grid-cols-3 gap-4 w-[80%]">
          {articles.slice(0, visibleCount).map(item => (
            <div className="flex flex-col justify-start items-start space-y-2 hover:cursor-pointer">
              <div>
                <img src={item.img} alt="" />
              </div>
              <div className="font-bold">
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
        {hiddenCount > 0 && (
          <button
            onClick={showMoreProducts}
            className="mt-4 px-20 py-2 text-green-500 border border-green-500 rounded hover:bg-green-500 hover:text-white transition"
          >
            <div className="flex flex-row justify-center items-center space-x-2">
              <span>
                Xem thêm <span className="font-bold">{hiddenCount}</span> bài tin sức khỏe khác
              </span>
              <span className="text-sm font-thin">
                <FaChevronDown />
              </span>
            </div>
          </button>
        )}
      </div>

      <div className="w-full flex flex-col justify-center items-center space-y-4">
        <div className="flex justify-start items-center w-[80%] mt-5">
          <p className="font-bold text-2xl">Thông tin Khuyến mãi</p>
        </div>
        <div className="grid grid-cols-3 gap-4 w-[80%]">
          {news.slice(0, visibleCount2).map(item => (
            <div className="flex flex-col justify-start items-start space-y-2">
              <div>
                <img src={item.img} alt="" />
              </div>
              <div className="font-bold">
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
        {hiddenCount2 > 0 && (
          <button
            onClick={showMoreProducts2}
            className="mt-4 px-20 py-2 text-green-500 border border-green-500 rounded hover:bg-green-500 hover:text-white transition"
          >
            <div className="flex flex-row justify-center items-center space-x-2">
              <span>
                Xem thêm <span className="font-bold">{hiddenCount2}</span> bài tin sức khỏe khác
              </span>
              <span className="text-sm font-thin">
                <FaChevronDown />
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  )
}

export default ContentHealth
