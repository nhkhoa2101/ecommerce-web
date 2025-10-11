import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'
import { IoBagAddSharp } from 'react-icons/io5'

const CartPage = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center bg-[#F5F7FB]">
      <Header />

      <div className="w-[80%] flex flex-col justify-center items-center space-y-3 py-32">
        <div className='text-7xl text-gray-600 '>
          <IoBagAddSharp />
        </div>
        <p>Oops! Giỏ thuốc của bạn chưa có sản phẩm nào!</p>
        <div className="w-[50%] text-center border-[1px] border-[#4CB551] text-[#4CB551] font-bold rounded-md p-2">
          <p>VỀ TRANG CHỦ AN KHANG</p>
        </div>
        <p className="space-x-2">
          <span>Khi cần trợ giúp vui lòng gọi</span>
          <span className="text-[#4CB551] hover:cursor-pointer">1900 1572</span>
          <span>(8h00 - 21h30)</span>
        </p>
      </div>

      <DetailHome />
      <Footer />
      <Associate />
    </div>
  )
}

export default CartPage
