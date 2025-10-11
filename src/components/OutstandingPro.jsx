import React, { useState } from 'react'
import dataHome from './data/dataHome'
import { FaChevronDown } from 'react-icons/fa6'

const OutstandingPro = () => {
  const [visibleCount, setVisibleCount] = useState(10) // Initially show 5 products

  const hiddenCount = dataHome.length - visibleCount

  const showMoreProducts = () => {
    setVisibleCount(dataHome.length) // Show 5 more products on click
  }
  return (
    <div className="w-full flex-col justify-center items-center flex space-y-4">
      <div className="flex justify-start items-center w-[80%] mt-5">
        <p className="font-bold">Sản phẩm nổi bật</p>
      </div>
      <div className="grid grid-cols-5 gap-4 w-[80%]">
        {dataHome.slice(0, visibleCount).map(item => (
          <div
            key={item.id}
            className="flex flex-col justify-center w-full border-[1px] rounded-md hover:border-[#4CB551] transition-all duration-300 hover:shadow-md"
          >
            <div className="flex flex-col h-[90%]">
              <div className="px-4">
                <img className="w-full" src={item.image} alt="" />
              </div>
              <div className="w-full px-2">
                <div className="w-[50%] bg-[#E8F1FB] text-xs text-[#1F4E95]">{item.quantity}</div>
              </div>
              <div className="px-2 mt-2">
                <p className="text-left text-sm truncate">{item.title}</p>
              </div>
              <div className="flex flex-row px-2 mt-2">
                <div className="flex flex-row text-red-500">
                  <p className="font-bold">{item.price}</p>
                  <p className="text-xs">₫</p>
                </div>
                <div>
                  <p>/{item.type}</p>
                </div>
              </div>
            </div>
            <div className="w-full p-2 mt-10 hover:cursor-pointer">
              <div className="bg-[#4CB551] text-white text-center p-2 rounded-md">
                <p className="text-xs">Thêm vào giỏ thuốc</p>
              </div>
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
              Xem thêm <span className="font-bold">{hiddenCount}</span> sản phẩm
            </span>
            <span className="text-sm font-thin">
              <FaChevronDown />
            </span>
          </div>
        </button>
      )}
    </div>
  )
}

export default OutstandingPro
