import React from 'react'
import news from '../components/data/news'
import { FiChevronRight } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'


const News = () => {
  const navigate = useNavigate()

  function gotoHealth() {
    navigate('/ban-tin-suc-khoe')
  }
  return (
    <div className="w-full flex justify-center items-center mt-5">
      <div className="w-[80%] bg-white flex flex-col justify-center items-center p-4 space-y-4">
        <div className="w-full">
          <p className="text-lg font-bold text-left">Bản tin sức khỏe</p>
        </div>
        <div className="flex flex-row justify-center items-start space-x-4 w-full">
          <div className="text-left w-[40%] space-y-2">
            <div>
              <img
                className="rounded-lg"
                src="https://cdnv2.tgdd.vn/mwg-static/ankhang/News/Thumb/1576041/nha-thuoc-an-khang-ket-hop-cung-menarini-to-chuc-hoi-thao-thumb638782475425970900.jpg"
                alt=""
              />
            </div>
            <div>
              <p className="text-sm font-bold">
                Nhà thuốc An Khang kết hợp cùng Menarini tổ chức hội thảo "Tư vấn và kiểm soát hiệu quả các bệnh lý đau
                thường gặp tại nhà thuốc"
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs ">2 ngày trước</p>
            </div>
          </div>
          <div className="grid grid-rows-3 grid-cols-2 gap-4 w-[60%]">
            {news.slice(0, 6).map(item => (
              <div key={item.id} className="flex flex-row justify-center items-start space-x-2">
                <div className="w-[50%]">
                  <img className="rounded-lg" src={item.img} alt="" />
                </div>
                <div className="w-[50%]">
                  <p className="truncate font-bold text-sm">{item.title}</p>
                  <p className='text-gray-500 text-xs'>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full">
          <div className="flex flex-row justify-center items-center hover:cursor-pointer text-green-500"
          onClick={gotoHealth}>
            <p>Xem tất cả</p>
            <div className="text-lg">
              <FiChevronRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default News
