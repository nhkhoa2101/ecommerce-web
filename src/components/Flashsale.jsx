import React, { useState } from 'react'
import salePill from '../components/data/salePill'

const Flashsale = () => {
  const [activeTab, setActiveTab] = useState('all') // State for tab switching

  // Function to filter pills based on active tab
  const filteredPills = salePill.filter(item => {
    if (activeTab === 'all') return true
    return item.category === activeTab // Assuming 'category' field exists in each item
  })

  return (
    <div className="w-full flex justify-center items-center">
      <div className="flex flex-col w-[80%] justify-center items-center mt-10 bg-[#006F67]">
        <div>
          <img
            src="https://cdnv2.tgdd.vn/mwg-static/common/Campaign/8e/85/8e850559038308098d721a0941596c91.png"
            alt=""
          />
        </div>
        {/* Tab Buttons */}
        <div className="flex space-x-4 mb-6">
          <button
            className={`py-2 px-4 rounded border-[1px] hover:text-green-500 transition-all duration-300 hover:border-green-500 ${
              activeTab === 'all' ? 'bg-[#EAC389] border-green-500 font-bold ' : 'bg-white'
            }`}
            onClick={() => setActiveTab('all')}
          >
            TẶNG QUÀ YÊU
          </button>
          <button
            className={`py-2 px-4 rounded border-[1px] hover:text-green-500 transition-all duration-300 hover:border-green-500 ${
              activeTab === 'vitamins' ? 'bg-[#EAC389] border-green-500 font-bold' : 'bg-white'
            }`}
            onClick={() => setActiveTab('vitamins')}
          >
            BILL 399K - Tặng quà hấp dẫn
          </button>
          <button
            className={`py-2 px-4 rounded border-[1px] hover:text-green-500 transition-all duration-300] hover:border-green-500 ${
              activeTab === 'antibiotics' ? 'bg-[#EAC389] border-green-500 font-bold' : 'bg-white'
            }`}
            onClick={() => setActiveTab('antibiotics')}
          >
            GIÁ TỐT QUÀ NGON
          </button>
          {/* Add more tab buttons for other categories as needed */}
        </div>

        {/* Pills Grid */}
        <div className="grid grid-cols-5 gap-4 w-full p-4">
          {filteredPills.map(item => (
            <div
              key={item.id}
              className="flex flex-col justify-center w-full border-[1px] rounded-md bg-white transition-all duration-300 hover:shadow-md"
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

export default Flashsale
