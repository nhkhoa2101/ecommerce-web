import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'
import { MdOutlinePhoneIphone } from 'react-icons/md'

const AccountPage = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center bg-[#F5F7FB]">
      <Header />

      <div className="flex flex-row w-[80%] justify-between items-center py-20">
        <div className="w-[50%]">
          <img src="https://cdn.tgdd.vn/2022/10/banner/TGDD-540x270-2.png" alt="" />
        </div>
        <div className="w-[50%] flex flex-col justify-center items-center bg-white space-y-5 rounded-lg py-20 shadow-md">
          <div className='text-xl'>
            <p>Tra cứu thông tin đơn hàng</p>
          </div>
          <div className="flex flex-row justify-center items-center border-[1px] rounded-full py-2 px-2 space-x-2 w-[300px] text-left">
            <div className='text-lg'>
              <MdOutlinePhoneIphone />
            </div>
            <div >
              <input
              className='focus:outline-none rounded-r-full text-sm w-[200px]'
              placeholder='Nhập số điện thoại'
               type="tel" />
            </div>
          </div>
          <div className='bg-[#4CB551] w-[300px] text-white text-center p-2 rounded-full '>
            <p>TIẾP TỤC</p>
          </div>
        </div>
      </div>

      <DetailHome />
      <Footer />
      <Associate />
    </div>
  )
}

export default AccountPage
