import React from 'react'
import CarouselHome from './CarouselHome'

const BannerHome = () => {
  return (
    <div className="w-full flex justify-center items-center mt-5">
      <div className="w-[80%] flex flex-row justify-center items-center">
        <div>
          <CarouselHome />
        </div>
        <div className="flex flex-col justify-center items-center w-full">
          <div className="rounded-lg">
            <img
              className="rounded-lg"
              src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/36/e9/36e93a8bc43e147329ad14dc8ab1e1d1.png"
              alt=""
            />
          </div>
          <div className="rounded-lg">
            <img
              className="rounded-lg"
              src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/23/0f/230f17888cfcb6194c7d4f1c393ec18b.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default BannerHome
