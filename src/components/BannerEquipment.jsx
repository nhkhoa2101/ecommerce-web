import React from 'react'

const BannerEquipment = () => {
  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-[80%] flex flex-row items-center justify-center space-x-4 mt-5">
        <div>
          <img
          className='rounded-lg'
            src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/ec/38/ec384876fe250ea1fc294f39a965bb08.jpg"
            alt=""
          />
        </div>
        <div>
          <img
          className='rounded-lg'
            src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/bf/41/bf41047c91585abd7eb5404c5d66dd64.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  )
}

export default BannerEquipment
