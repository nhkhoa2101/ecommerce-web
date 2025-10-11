import React from 'react'
import { FaAward } from 'react-icons/fa6'
import { CiClock2 } from 'react-icons/ci'
import { MdDeliveryDining } from 'react-icons/md'
import { BsArrowRepeat } from 'react-icons/bs'

const DetailHome = () => {
  return (
    <div className="w-full justify-center items-center flex bg-[#EBF8ED] mt-10">
      <div className="w-[80%] flex flex-row justify-center items-center">
        <div className="w-full flex flex-col justify-center items-start space-y-4 p-4">
          <div className="flex flex-row justify-center items-center space-x-2">
            <div className="bg-[#219653] text-white p-2 rounded-full text-3xl">
              <FaAward />
            </div>
            <div>
              <p className="text-[#219653] font-bold text-left">CAM KẾT 100%</p>
              <p className="text-sm text-gray-700 text-left">thuốc chính hãng</p>
            </div>
          </div>
          <div className="flex flex-row justify-center items-center space-x-2">
            <div className="bg-[#219653] text-white p-2 rounded-full text-3xl">
              <CiClock2 />
            </div>
            <div>
              <p className="text-[#219653] font-bold text-left">GIAO NHANH 2 GIỜ</p>
              <p className="text-sm text-blue-900 hover:cursor-pointer text-left">xem chi tiết</p>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col justify-center items-start space-y-4 p-4">
          <div className="flex flex-row justify-center items-center space-x-2">
            <div className="bg-[#219653] text-white p-2 rounded-full text-3xl">
              <MdDeliveryDining />
            </div>
            <div>
              <p className="text-[#219653] font-bold text-left">MIỄN PHÍ GIAO HÀNG</p>
              <p className="text-sm text-gray-700 text-left">đơn hàng từ 150.000đ</p>
            </div>
          </div>
          <div className="flex flex-row justify-center items-center space-x-2">
            <div className="bg-[#219653] text-white p-2 rounded-full text-3xl">
              <BsArrowRepeat />
            </div>
            <div>
              <p className="text-[#219653] font-bold text-left">ĐỔI TRẢ TRONG 3 NGÀY</p>
              <p className="text-sm text-blue-900 hover:cursor-pointer text-left">xem chi tiết</p>
            </div>
          </div>
        </div>
        <div className='w-full flex flex-col justify-center items-start space-y-4 p-4'>
          <div>
            <p className="text-left text-[#219653] font-bold">HỆ THỐNG 326</p>
            <p className="text-left text-[#219653] font-bold">NHÀ THUỐC AN KHANG</p>
          </div>
          <div className='bg-[#4CB551] text-white p-3 rounded-md hover:cursor-pointer font-bold text-sm'>
            <p>Xem danh sách nhà thuốc</p>
          </div>
        </div>
        <div className='w-full flex justify-center items-center'>
            <img
            className='w-[50%]' 
            src="https://png.pngtree.com/png-clipart/20230917/original/pngtree-cartoon-family-from-the-old-west-clipart-vector-png-image_12271262.png" alt="" />
        </div>
      </div>
    </div>
  )
}

export default DetailHome
