import React, { useEffect, useState } from 'react'
import { FaChevronRight } from 'react-icons/fa6'
import { FaChevronLeft } from 'react-icons/fa6'
import { FiZoomIn } from 'react-icons/fi'
import { IoClose } from 'react-icons/io5'
import { LiaAwardSolid } from 'react-icons/lia'
import { GoPaperclip } from 'react-icons/go'
import { IoDocumentTextOutline } from 'react-icons/io5'
import { IoChevronDownOutline } from 'react-icons/io5'
import { BiSolidCheckShield } from 'react-icons/bi'
import { FaCircleCheck } from 'react-icons/fa6'
import qrcode from '../assets/qrcode.png'
import { FiShield } from 'react-icons/fi'
import { RiEBikeLine } from 'react-icons/ri'
import { HiOutlineTag } from 'react-icons/hi'

const Product = () => {
  const [expanded, setExpanded] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const [activeTab, setActiveTab] = useState('images') // Default tab

  const handleTabSwitch = tab => {
    setActiveTab(tab)
  }

  const togglePopup = () => {
    setIsOpen(!isOpen)
  }

  const showImageCount = () => {
    return `${currentIndex + 1} | ${images.length}`
  }

  const images = [
    'https://cdn.thegioididong.com/Products/Images/10244/129157/panadol-extra-hop180v-2-1.jpg',
    'https://cdn.thegioididong.com/Products/Images/10244/129157/panadol-extra-hop180v-3-1.jpg',
    'https://cdn.thegioididong.com/Products/Images/10244/129157/panadol-extra-hop180v-4.jpg',
    'https://cdn.thegioididong.com/Products/Images/10244/129157/panadol-extra-hop180v-6.jpg',
    'https://cdn.thegioididong.com/Products/Images/10244/129157/panadol-extra-hop180v-7.jpg',
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
        setIsTransitioning(false)
      }, 100) // transition duration
    }
  }

  //   useEffect(() => {
  //     const autoSlide = setInterval(() => {
  //       nextSlide()
  //     }, 3000) // Auto-slide every 3 seconds

  //     return () => clearInterval(autoSlide)
  //   }, [])

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-[80%] flex flex-col justify-center items-center">
        <div className="flex flex-row justify-start items-center w-full space-x-2 mt-5">
          <p className="text-blue-500 hover:cursor-pointer">Giảm đau, hạ sốt, kháng viêm</p>
          <div className="text-xs font-thin">
            <FaChevronRight />
          </div>
          <p className="text-blue-500 hover:cursor-pointer">Thuốc đau đầu, hạ sốt</p>
        </div>

        <div className="flex flex-row justify-center items-start w-full h-full space-x-6 mt-5">
          <div className="w-[60%] flex flex-col justify-center items-center">
            <div className="w-full flex justify-end items-center ">
              <div className="bg-[#E4EDF7] rounded-full p-1">
                <p className="text-[#1F4E95] text-xs">15 vỉ x 12 viên</p>
              </div>
            </div>
            <div className="relative w-full">
              <div className="overflow-hidden rounded-lg">
                <div
                  className="flex transition-transform duration-200 ease-in-out"
                  style={{
                    transform: `translateX(-${currentIndex * 100}%)`,
                  }}
                >
                  {images.map((image, index) => (
                    <img key={index} src={image} alt="Carousel" className="w-full object-cover" />
                  ))}
                </div>
              </div>
              <div className=" w-full flex flex-row justify-between items-center absolute bottom-2 left-2 ">
                {/* <div className=" text-white w-full">{showImageCount()}</div> */}
                <div className="flex flex-row  space-x-1 p-1 text-sm bg-gray-100 rounded-full text-gray-700">
                  <div>{currentIndex + 1}</div>
                  <div>/</div>
                  <div>{images.length}</div>
                </div>

                <div className="bg-gray-100 rounded-full p-2 hover:cursor-pointer" onClick={togglePopup}>
                  <div>
                    <FiZoomIn />
                  </div>
                </div>
              </div>

              {isOpen && (
                <div
                  className="w-full h-full fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50 "
                  //   onClick={togglePopup}
                >
                  <div className="w-[80%] h-[80%] flex flex-col justify-start items-center bg-white overflow-y-auto">
                    <div className="w-full flex flex-col justify-center items-center">
                      {/* Tab Buttons */}
                      <div className="w-full flex flex-row justify-between border-b sticky top-0 bg-white z-10">
                        <div className="w-full flex flex-row justify-center items-center space-x-4">
                          <button
                            className={`py-2 px-4 text-lg font-bold ${
                              activeTab === 'images' ? 'text-green-500 border-b-2 border-green-500' : 'text-gray-600'
                            }`}
                            onClick={() => handleTabSwitch('images')}
                          >
                            Hình ảnh
                          </button>
                          <button
                            className={`py-2 px-4 text-lg font-bold ${
                              activeTab === 'highlights'
                                ? 'text-green-500 border-b-2 border-green-500'
                                : 'text-gray-600'
                            }`}
                            onClick={() => handleTabSwitch('highlights')}
                          >
                            Đặc điểm nổi bật
                          </button>
                          <button
                            className={`py-2 px-4 text-lg font-bold ${
                              activeTab === 'productInfo'
                                ? 'text-green-500 border-b-2 border-green-500'
                                : 'text-gray-600'
                            }`}
                            onClick={() => handleTabSwitch('productInfo')}
                          >
                            Thông tin sản phẩm
                          </button>
                        </div>
                        <button className="bg-gray-300 p-4" onClick={togglePopup}>
                          <IoClose />
                        </button>
                      </div>

                      {/* Tab Content */}
                      <div className="w-[80%]">
                        {activeTab === 'images' && (
                          <div className=" w-full relative  overflow-hidden rounded-lg">
                            <div
                              className="flex transition-transform duration-200 ease-in-out"
                              style={{
                                transform: `translateX(-${currentIndex * 100}%)`,
                              }}
                            >
                              {images.map((image, index) => (
                                <img key={index} src={image} alt="Carousel" className="w-full object-cover" />
                              ))}
                            </div>
                            <div className="flex flex-row  space-x-1 p-1 text-sm  rounded-full text-gray-700">
                              <div>{currentIndex + 1}</div>
                              <div>/</div>
                              <div>{images.length}</div>
                            </div>
                            <button
                              onClick={prevSlide}
                              className="absolute top-1/2 left-0 transform -translate-y-1/2 p-2 text-sm bg-transparent border-[1px] text-gray-300 hover:text-black hover:border-black transition-all duration-200 shadow-md rounded-full"
                            >
                              <FaChevronLeft />
                            </button>

                            <button
                              onClick={nextSlide}
                              className="absolute top-1/2 right-0 transform -translate-y-1/2 p-2 text-sm bg-transparent border-[1px] text-gray-300 hover:text-black hover:border-black transition-all duration-200 shadow-md rounded-full"
                            >
                              <FaChevronRight />
                            </button>
                          </div>
                        )}

                        {activeTab === 'highlights' && (
                          <div className="w-full p-4">
                            <table className="min-w-full table-auto ">
                              <tbody>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Công dụng</td>
                                  <td className="p-2">Hạ sốt, giảm đau</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Thành phần chính</td>
                                  <td className="p-2">
                                    <ul className="list-disc pl-5">
                                      <li>
                                        <a href="#" className="text-blue-600">
                                          Cafein
                                        </a>
                                      </li>
                                      <li>
                                        <a href="#" className="text-blue-600">
                                          Paracetamol
                                        </a>
                                      </li>
                                    </ul>
                                  </td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Đối tượng sử dụng</td>
                                  <td className="p-2">Người lớn, trẻ em ≥ 12 tuổi</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Thương hiệu</td>
                                  <td className="p-2">GlaxoSmithKline (gsk) (Anh)</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Nhà sản xuất</td>
                                  <td className="p-2">Sanofi</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Nơi sản xuất</td>
                                  <td className="p-2">Việt Nam</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Dạng bào chế</td>
                                  <td className="p-2">Viên nén</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Cách đóng gói</td>
                                  <td className="p-2">15 vỉ x 12 viên</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Thuốc cần kê toa</td>
                                  <td className="p-2">Không</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Bảo quản</td>
                                  <td className="p-2">Nơi khô ráo, dưới 30°C</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Hạn dùng</td>
                                  <td className="p-2">24 tháng kể từ ngày sản xuất</td>
                                </tr>
                                <tr className="border-b border-gray-200">
                                  <td className="p-2 font-semibold text-gray-800">Số đăng kí</td>
                                  <td className="p-2">GC-307-18</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        )}

                        {activeTab === 'productInfo' && (
                          <div className="w-full flex flex-col justify-center items-start space-y-4">
                            <p className="text-lg font-bold">THÔNG TIN SẢN PHẨM</p>
                            <div className="bg-[#EBF8ED] p-2">
                              <p className="text-black">
                                Mọi thông tin dưới đây đã được Dược sĩ biên soạn lại. Tuy nhiên, nội dung hoàn toàn giữ
                                nguyên dựa trên tờ Hướng dẫn sử dụng, chỉ thay đổi về mặt hình thức.
                              </p>
                            </div>

                            <div className="flex flex-col space-y-1">
                              <p className="text-lg font-bold">1. Thành phần</p>
                              <p>Mỗi viên nén Panadol Extra chứa:</p>
                              <ul className="list-disc pl-10">
                                <li>Hoạt chất: Paracetamol 500mg, Caffeine 65mg.</li>
                                <li>
                                  Tá dược: Pregelatinised starch, Maize starch, Povidone, Potassium Sorbate,Talc,
                                  Stearic acid, Croscarmellose sodium.
                                </li>
                              </ul>
                            </div>

                            <div className="flex flex-col space-y-1">
                              <p className="text-lg font-bold">2. Công dụng (Chỉ định)</p>
                              <p>
                                Panadol Extra chứa paracetamol là một chất hạ sốt, giảm đau và caffeine là một chất tăng
                                cường tác dụng giảm đau của paracetamol. Panadol Extra có hiệu quả trong:
                              </p>
                              <p>Điều trị đau nhẹ đến vừa và hạ sốt bao gồm:</p>
                              <ul className="list-disc pl-10">
                                <li>Đau đầu.</li>
                                <li>Đau nửa đầu.</li>
                                <li>Đau cơ.</li>
                                <li>Đau bụng kinh.</li>
                                <li>Đau họng.</li>
                                <li>Đau cơ xương.</li>
                                <li>Sốt và đau sau khi tiêm vacxin.</li>
                                <li>Đau sau khi nhổ răng hoặc sau các thủ thuật nha khoa.</li>
                                <li>Đau răng.</li>
                                <li>Đau do viêm xương khớp.</li>
                              </ul>
                            </div>

                            <div className="flex flex-col space-y-2">
                              <p className="text-lg font-bold">3. Cách dùng - Liều dùng</p>
                              <ul className="list-disc pl-10">
                                <li>
                                  Người lớn (kể cả người cao tuổi) và trẻ em từ 12 tuổi trở lên. Chỉ dùng đường uống.
                                </li>
                                <li>
                                  Nên dùng 500mg paracetamol/ 65mg caffeine đến 1000mg paracetamol/ 130mg caffeine (1
                                  hoặc 2 viên) mỗi 4 đến 6 giờ nếu cần..
                                </li>
                                <li>Liều tối đa hàng ngày: 4000mg/520mg (paracetamol/ caffeine).</li>
                                <li>Thời gian tối thiểu dùng liều lặp lại: 4 giờ.</li>
                                <li>Không dùng các thuốc khác có chứa paracetamol.</li>
                                <li>Không dùng quá liều chỉ định.</li>
                                <li>Trẻ em dưới 12 tuổi: không khuyến nghị dùng thuốc này cho trẻ em dưới 12 tuổi.</li>
                              </ul>
                              <p className="font-bold">- Quá liều</p>
                              <p className="underline-offset-4 underline italic">Paracetamol</p>
                              <p className="italic">Triệu chứng</p>
                              <ul className="list-disc pl-10">
                                <li>Dùng quá liều paracetamol có thể gây suy gan.</li>
                              </ul>
                              <p className="italic">Điều trị</p>
                              <ul className="list-disc pl-10">
                                <li>
                                  Áp dụng các biện pháp kiểm soát ý tế khi xảy ra trường hợp quá liều thậm chí khi các
                                  triệu chứng của hiện tượng quá liều không xuất hiện.
                                </li>
                                <li>Có thể dùng N-acetylcysteine hoặc methionin.</li>
                              </ul>
                              <p className="italic underline-offset-4 underline">Caffeine</p>
                              <p className="italic">Triệu chứng</p>
                              <ul className="list-disc pl-10">
                                <li>
                                  Quá liều Caffein có thể gây đau thượng vị, nôn, tăng bài niệu, nhịp tim nhanh, kích
                                  thích thần kinh trung ương (mất ngủ, thao thức, kích động, bối rối, hoảng sợ, run, co
                                  giật).
                                </li>
                                <li>
                                  Khi dùng thuốc có thể gây ra độc tính nghiệm trọng với gan do quá liều paracetamol.
                                </li>
                              </ul>
                              <p className="italic">Điều trị</p>
                              <ul className="list-disc pl-10">
                                <li>
                                  Không có chất giải độc đặc hiệu nhưng có thể dùng các biện pháp cấp cứu thích hợp như
                                  dùng thuốc kháng thụ thể beta giao cảm để ngăn chặn độc tính trên tim.
                                </li>
                              </ul>
                            </div>

                            <div className="flex flex-col space-y-2">
                              <p className="text-lg font-bold">4. Chống chỉ định</p>
                              <p>
                                Paracetamol - Caffein chống chỉ định trên những bệnh nhân có tiền sử quá mẫn với
                                paracetamol, caffeine hoặc với bất kỳ tá dược nào của thuốc.
                              </p>
                            </div>

                            <div className="flex flex-col space-y-2">
                              <p className="text-lg font-bold">5. Tác dụng phụ</p>
                              <p className="italic">Dữ liệu thu được từ thử nghiệm lâm sàng</p>
                              <ul className="list-disc pl-10">
                                <li>
                                  Các tác dụng không mong muốn thu được từ dữ liệu của thử nghiệm lâm sàng thường hiếm
                                  khi xảy ra và trên một số ít bệnh nhân.
                                </li>
                              </ul>
                              <p className="italic">Dữ liệu thu được từ quá trình lưu hành sản phẩm</p>
                              <ul>
                                <li>
                                  Các tác dụng không mong muốn thu được trong quá trình lưu hành sản phẩm ở liều dùng
                                  khuyến nghị được đưa ra trong bảng dưới đây theo phân loại hệ thống cơ quan của cơ thể
                                  về tần suất xuất hiện.
                                </li>
                                <li></li>
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={prevSlide}
                className="absolute top-1/2 left-0 transform -translate-y-1/2 p-2 text-sm bg-transparent border-[1px] text-gray-300 hover:text-black hover:border-black transition-all duration-200 shadow-md rounded-full"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={nextSlide}
                className="absolute top-1/2 right-0 transform -translate-y-1/2 p-2 text-sm bg-transparent border-[1px] text-gray-300 hover:text-black hover:border-black transition-all duration-200 shadow-md rounded-full"
              >
                <FaChevronRight />
              </button>
            </div>
            <div onClick={togglePopup} className="cursor-pointer">
              <p className="text-blue-500">Xem tất cả hình</p>
            </div>
            <div className="flex flex-row justify-center items-center space-x-4 mt-5">
              <div className="flex flex-col justify-center items-center">
                <div
                  onClick={() => {
                    togglePopup()
                    handleTabSwitch('highlights')
                  }}
                  className="border-[1px] border-gray-300 rounded-lg text-gray-500 text-3xl w-[60px] h-[60px] flex justify-center items-center cursor-pointer"
                >
                  <LiaAwardSolid />
                </div>
                <div className="text-gray-500 text-sm text-center">
                  <p>Đặc điểm</p>
                  <p>nổi bật</p>
                </div>
              </div>
              <div className="flex flex-col justify-center items-center">
                <div
                  onClick={() => {
                    togglePopup()
                    handleTabSwitch('images')
                  }}
                  className="border-[1px] border-green-500 rounded-lg text-gray-500 text-3xl w-[60px] h-[60px] flex justify-center items-center cursor-pointer"
                >
                  <img
                    src="https://cdn.thegioididong.com/Products/Images/10244/129157/panadol-extra-hop180v-2-1.jpg"
                    alt=""
                  />
                </div>
                <div className=" text-sm text-center">
                  <p>Hình ảnh</p>
                  <p>sản phẩm</p>
                </div>
              </div>
              <div className="flex flex-col justify-center items-center">
                <div className="border-[1px] border-gray-300 rounded-lg text-gray-500 text-3xl w-[60px] h-[60px] flex justify-center items-center cursor-pointer">
                  <GoPaperclip />
                </div>
                <div className="text-gray-500 text-sm text-center">
                  <p>Hướng dẫn</p>
                  <p>sử dụng</p>
                </div>
              </div>
              <div className="flex flex-col justify-center items-center">
                <div
                  onClick={() => {
                    togglePopup()
                    handleTabSwitch('productInfo')
                  }}
                  className="border-[1px] border-gray-300 rounded-lg text-gray-500 text-3xl w-[60px] h-[60px] flex justify-center items-center cursor-pointer"
                >
                  <IoDocumentTextOutline />
                </div>
                <div className="text-gray-500 text-sm text-center">
                  <p>Thông tin</p>
                  <p>sản phẩm</p>
                </div>
              </div>
            </div>
            <div>
              <div>
                <p className="text-lg font-bold">THÔNG TIN SẢN PHẨM</p>
                <div className="bg-[#EBF8ED] p-2">
                  <p className="text-black">
                    Mọi thông tin dưới đây đã được Dược sĩ biên soạn lại. Tuy nhiên, nội dung hoàn toàn giữ nguyên dựa
                    trên tờ Hướng dẫn sử dụng, chỉ thay đổi về mặt hình thức.
                  </p>
                </div>

                <div className="flex flex-col space-y-1">
                  <p className="text-lg font-bold">1. Thành phần</p>
                  <p>Mỗi viên nén Panadol Extra chứa:</p>
                  <ul className="list-disc pl-10">
                    <li>Hoạt chất: Paracetamol 500mg, Caffeine 65mg.</li>
                    <li>
                      Tá dược: Pregelatinised starch, Maize starch, Povidone, Potassium Sorbate,Talc, Stearic acid,
                      Croscarmellose sodium.
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col space-y-1">
                  <p className="text-lg font-bold">2. Công dụng (Chỉ định)</p>
                  <p>
                    Panadol Extra chứa paracetamol là một chất hạ sốt, giảm đau và caffeine là một chất tăng cường tác
                    dụng giảm đau của paracetamol. Panadol Extra có hiệu quả trong:
                  </p>
                  <p>Điều trị đau nhẹ đến vừa và hạ sốt bao gồm:</p>
                </div>
                <p>...</p>
              </div>
              <div
                className="mt-5"
                onClick={() => {
                  togglePopup()
                  handleTabSwitch('productInfo')
                }}
              >
                <p className="flex flex-row justify-center items-center cursor-pointer text-blue-500 space-x-1">
                  <span>Xem thêm</span>
                  <span>
                    <IoChevronDownOutline />
                  </span>
                </p>
              </div>
            </div>
            <div className="w-full bg-[#F9FBFF] flex flex-row justify-start items-start mt-5 space-x-2 p-2 rounded-lg cursor-pointer">
              <div className="w-[100px] h-[100px]">
                <img
                  className="rounded-lg"
                  src="https://cdnv2.tgdd.vn/mwg-static/ankhang/Medicine/Thuy%20Trang.jpg"
                  alt=""
                />
              </div>
              <div className="flex flex-col justify-center items-start space-y-2">
                <div className="flex flex-row justify-start items-center space-x-1 text-xs bg-[#42A947] text-white rounded-full p-1">
                  <div>
                    <BiSolidCheckShield />
                  </div>
                  <p>Thẩm định nội dung bởi</p>
                </div>
                <p className="font-bold text-blue-700">Dược sĩ Đại học Hồ Thị Thùy Trang</p>
                <p className="text-sm">Chuyên khoa: Dược</p>
                <p className="text-sm">
                  Dược sĩ Đại học Hồ Thị Thùy Trang có hơn 4 năm kinh nghiệm công tác trong lĩnh vực tư vấn Dược phẩm.
                  Hiện đang là quản lí tại nhà thuốc An Khang.
                </p>
              </div>
            </div>
          </div>

          <div className="w-[40%] flex flex-col justify-start items-start space-y-4">
            <p className="text-2xl font-bold">Panadol Extra giảm đau hạ sốt (15 vỉ x 12 viên)</p>
            <div className="flex flex-row justify-start items-center space-x-2">
              <div className="flex flex-row justify-center items-center space-x-2 text-green-600">
                <FaCircleCheck />
                <p>Còn hàng</p>
              </div>
              <p>|</p>
              <div className="flex flex-row justify-center items-center">
                <p>Mã: 129157</p>
              </div>
            </div>
            <div className="flex flex-row justify-start items-center space-x-2">
              <div className="flex flex-col justify-center items-center border-[1px] border-gray-300 rounded-lg p-2 space-y-2 shadow-md">
                <div className="flex flex-row justify-center items-center">
                  <p className="justify-start text-center flex text-red-500 font-bold text-lg">
                    <span>1.300</span>
                    <span className="text-xs">₫</span>
                  </p>
                  <p>/</p>
                  <p>viên</p>
                </div>
                <div className="bg-[#39B54A] text-white text-sm rounded-lg p-2 font-bold">
                  <p>Thêm vào giỏ thuốc</p>
                </div>
              </div>
              <div className="flex flex-col justify-center items-center border-[1px] border-gray-300 rounded-lg p-2 space-y-2 shadow-md">
                <div className="flex flex-row justify-center items-center">
                  <p className="justify-start text-center flex text-red-500 font-bold text-lg">
                    <span>234.000</span>
                    <span className="text-xs">₫</span>
                  </p>
                  <p>/</p>
                  <p>hộp</p>
                </div>
                <div className="bg-[#39B54A] text-white text-sm rounded-lg p-2 font-bold">
                  <p>Thêm vào giỏ thuốc</p>
                </div>
              </div>
            </div>
            <p>
              Gọi nhận tư vấn với dược sĩ <span className="text-blue-600 cursor-pointer">1900 1572</span> (8:00 - 21:30,
              1000đ/phút)
            </p>
            <div className="border-[1px] border-gray-300 rounded-lg w-full">
              <table className="w-full table-auto ">
                <tbody>
                  <tr className="border-b border-gray-200">
                    <td className="p-2 font-semibold text-gray-800">Công dụng</td>
                    <td className="p-2">Hạ sốt, giảm đau</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-2 font-semibold text-gray-800">Thành phần chính</td>
                    <td className="p-2">
                      <ul className="list-disc pl-5">
                        <li>
                          <a href="#" className="text-blue-600">
                            Cafein
                          </a>
                        </li>
                        <li>
                          <a href="#" className="text-blue-600">
                            Paracetamol
                          </a>
                        </li>
                      </ul>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-2 font-semibold text-gray-800">Đối tượng sử dụng</td>
                    <td className="p-2">Người lớn, trẻ em ≥ 12 tuổi</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-2 font-semibold text-gray-800">Thương hiệu</td>
                    <td className="p-2">GlaxoSmithKline (gsk) (Anh)</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-2 font-semibold text-gray-800">Nhà sản xuất</td>
                    <td className="p-2">Sanofi</td>
                  </tr>
                  <tr className="border-b border-gray-200">
                    <td className="p-2 font-semibold text-gray-800">Nơi sản xuất</td>
                    <td className="p-2">Việt Nam</td>
                  </tr>
                </tbody>
              </table>
              <div
                className="text-center p-2 text-sm text-blue-500 hover:cursor-pointer"
                onClick={() => {
                  togglePopup()
                  handleTabSwitch('highlights')
                }}
              >
                <p>Xem tất cả đặc điểm nổi bật</p>
              </div>
            </div>
            <div className="flex flex-row justify-center items-start w-full bg-[#F6F6F6] p-2 space-x-2 rounded-lg">
              <div className="flex flex-col justify-center items-center space-y-2 ">
                <div className="w-[70px] h-[70px]">
                  <img src={qrcode} alt="" />
                </div>
                <p className="italic text-xs text-gray-500 text-center">Quét để tải App</p>
              </div>
              <div className="flex flex-col justify-center items-center space-y-2">
                <div className="flex flex-row justify-center items-center space-x-1">
                  <div className="w-[30px] h-[30px]">
                    <img
                      src="https://cdn.haitrieu.com/wp-content/uploads/2021/11/Logo-The-Gioi-Di-Dong-MWG.png"
                      alt=""
                    />
                  </div>
                  <p className="text-lg">Quà Tặng VIP</p>
                </div>
                <p className="text-sm text-center">Tích & Sử dụng điểm cho khách hàng thân thiết</p>
                <p className="text-xs text-gray-500">Sản phẩm của tập đoàn MWG</p>
              </div>
              <div className="flex flex-col justify-center items-center space-y-2">
                <div className='cursor-pointer'>
                  <img src="https://cdnv2.tgdd.vn/webmwg/2024/ak/images/promote_loyalty/ggplay.png" alt="" />
                </div>
                <div className='cursor-pointer'>
                  <img src="https://cdnv2.tgdd.vn/webmwg/2024/ak/images/promote_loyalty/appstore.png" alt="" />
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center items-start space-y-4 bg-[#EBF8ED] p-3 rounded-lg w-full">
              <div className="flex flex-row justify-center items-center space-x-4">
                <div className="bg-[#358839] text-white rounded-full p-2">
                  <FiShield />
                </div>
                <p className="text-sm">
                  <span className="font-bold">Cam kết 100% </span>
                  <span>thuốc chính hãng</span>
                </p>
              </div>
              <div className="flex flex-row justify-center items-center space-x-4">
                <div className="bg-[#358839] text-white rounded-full p-2">
                  <RiEBikeLine />
                </div>
                <p className="text-sm">
                  <span className="font-bold">Miễn phí giao </span>
                  <span>đơn hàng từ 150.000đ. </span>
                  <span className="text-blue-500 hover:cursor-pointer">Xem chi tiết</span>
                </p>
              </div>
              <div className="flex flex-row justify-center items-center space-x-4">
                <div className="bg-[#358839] text-white rounded-full p-2">
                  <HiOutlineTag />
                </div>
                <p>
                  <span className="font-bold">Giao nhanh </span>
                  <span>2 giờ</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product
