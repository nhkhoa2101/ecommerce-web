import React from 'react'
import testData3 from './data/testData3'
import { GoChevronRight } from 'react-icons/go'

const RelevantMeds = () => {
  return (
    <div className="w-full flex justify-center items-center mt-5">
      <div className="w-[80%] bg-white flex flex-col justify-center items-center space-y-2">
        <div className="flex flex-row justify-between items-center w-full mt-5">
          <p className='font-bold'>THUỐC ĐAU ĐẦU, HẠ SỐT KHÁC</p>
          <div className="flex flex-row items-center justify-center text-blue-500 cursor-pointer">
            <p>Xem tất cả Thuốc đau đầu, hạ sốt khác </p>
            <GoChevronRight />
          </div>
        </div>
        <div className="grid grid-cols-5 gap-4">
          {testData3.map(item => (
            <div
              key={item.id}
              className="flex flex-col justify-center w-full border-[1px] rounded-md hover:border-[#4CB551] transition-all duration-300 hover:shadow-md cursor-pointer"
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
      </div>
    </div>
  )
}

export default RelevantMeds
