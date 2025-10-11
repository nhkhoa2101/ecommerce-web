import React from 'react'
import category from '../components/data/category'

const SearchWord = () => {
  return (
    <div className='w-full flex justify-center items-center mt-5'>
        <div className='w-[80%] bg-white flex flex-col justify-center items-start p-4 space-y-2'>
            <div>
                <p className='font-bold text-lg'>Tìm kiếm nhiều</p>
            </div>
            <div className='flex flex-wrap gap-3'>
                {category.map(item => (
                    <div
                    className='border-gray-300 border-[1px] p-2 rounded-full text-center' 
                    key={item.id}>
                        <p className='text-sm'>{item.word}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default SearchWord