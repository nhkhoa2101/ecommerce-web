import React from 'react'

const Banner = () => {
  return (
    <div className='flex justify-center items-center'>
      <div className="flex flex-row justify-center items-center space-x-2 w-[80%] mt-5">
        <div>
          <img
          className='rounded-xl'
            src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/a7/6e/a76e379dcca8e1b1488f75554bab4665.png"
            alt=""
          />
        </div>
        <div>
          <img
          className='rounded-xl'
            src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Banner/a5/b5/a5b51f67309540efe3dd8f3dba4e8660.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  )
}

export default Banner
