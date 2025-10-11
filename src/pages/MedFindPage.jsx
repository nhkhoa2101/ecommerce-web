import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'

const MedFindPage = () => {
  return (
    <div className="bg-[#F5F7FB] flex flex-col w-full justify-center items-center">
      <Header />

      <div className="w-[80%] flex mt-5">
        <img
          className="rounded-lg"
          src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/f6/97/f6977feb9ba0bdbbaab2d1e3b2a903a2.jpg"
          alt=""
        />
      </div>

      <div className="flex flex-row justify-center items-center mt-5 space-x-4 mb-10">
        <div className="bg-[#4CB551] text-white text-sm font-bold py-4 px-20 rounded-lg hover:cursor-pointer">
          <p>Tải hình lên</p>
        </div>
        <div className="bg-[#4CB551] text-white text-sm font-bold py-4 px-20 rounded-lg hover:cursor-pointer">
          <p>Tìm tên thuốc</p>
        </div>
      </div>

      <DetailHome />
      <Footer />
      <Associate />
    </div>
  )
}

export default MedFindPage
