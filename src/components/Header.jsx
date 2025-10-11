import React, { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { FaLocationDot } from 'react-icons/fa6'
import { FaCaretDown } from 'react-icons/fa'
import { CiSearch } from 'react-icons/ci'
import { AiOutlineFileSearch } from 'react-icons/ai'
import { BsHandbag } from 'react-icons/bs'
import { IoChevronDownOutline } from 'react-icons/io5'
import { IoIosClose } from 'react-icons/io'
import { FiSearch } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const Header = () => {
  const suggestions = [
    'Cam kết 100% thuốc chính hãng',
    'Tìm theo bệnh, tên thuốc',
    'Miễn phí giao đơn hàng từ 150.000₫',
    'Giao nhanh 2 giờ',
    'Đổi trả trong 3 ngày',
  ]
  const [placeholderIndex, setPlaceholderIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex(prevIndex => (prevIndex + 1) % suggestions.length)
    }, 3000) // switch every 3 seconds

    return () => clearInterval(interval)
  }, [])

  const locations = [
    'Hồ Chí Minh',
    'Đà Nẵng',
    'Bà Rịa - Vũng Tàu',
    'Bắc Kạn',
    'Bắc Ninh',
    'Bình Định',
    'Bình Phước',
    'Hà Nội',
    'An Giang',
    // Add more locations...
  ]

  const navigate = useNavigate()

  const [isOpen, setIsOpen] = useState(false)

  const togglePopup = () => {
    setIsOpen(!isOpen)
  }

  const [isHidden, setIsHidden] = useState(false)
  const [isHidden2, setIsHidden2] = useState(false)
  const [isHidden3, setIsHidden3] = useState(false)
  const [isHidden4, setIsHidden4] = useState(false)
  const [isHidden5, setIsHidden5] = useState(false)

  const [isExpanded, setIsExpanded] = useState(false)
  const [isExpanded2, setIsExpanded2] = useState(false)
  const [isExpanded3, setIsExpanded3] = useState(false)
  const [isExpanded4, setIsExpanded4] = useState(false)
  const [isExpanded5, setIsExpanded5] = useState(false)

  const handleHover = () => {
    setIsExpanded(!isExpanded)
  }
  const handleHover2 = () => {
    setIsExpanded2(!isExpanded2)
  }
  const handleHover3 = () => {
    setIsExpanded3(!isExpanded3)
  }
  const handleHover4 = () => {
    setIsExpanded4(!isExpanded4)
  }
  const handleHover5 = () => {
    setIsExpanded5(!isExpanded5)
  }

  const onClick1 = () => {
    setIsHidden(!isHidden)
  }
  const onClick2 = () => {
    setIsHidden2(!isHidden2)
  }
  const onClick3 = () => {
    setIsHidden3(!isHidden3)
  }
  const onClick4 = () => {
    setIsHidden4(!isHidden4)
  }
  const onClick5 = () => {
    setIsHidden5(!isHidden5)
  }

  const [selectedLocation, setSelectedLocation] = useState('Hà Nội')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLocations = locations.filter(location => location.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleSelectLocation = location => {
    setSelectedLocation(location)
    setIsOpen(false)
  }

  function gotoHome() {
    navigate('/')
  }
  function gotoTPCN() {
    navigate('/thuc-pham-chuc-nang')
  }
  function gotoMedFind() {
    navigate('/tra-cuu-thong-tin-thuoc')
  }
  function gotoHistory() {
    navigate('/lich-mua-hang/dang-nhap')
  }
  function gotoCart() {
    navigate('/gio-hang')
  }
  function gotoHealth() {
    navigate('/ban-tin-suc-khoe')
  }
  function gotoEquipment() {
    navigate('/dung-cu-y-te')
  }
  function gotoBGTN() {
    navigate('/bo-gan-thanh-nhiet')
  }

  return (
    <div className="flex flex-col justify-center items-center bg-[#4CB551] text-white py-4 space-y-4">
      <div className="flex flex-row justify-center items-center w-[80%] space-x-4">
        {/* Logo */}
        <div className="w-[10%] hover:cursor-pointer" onClick={gotoHome}>
          <img src={logo} alt="logo" className="" />
        </div>

        {/* Địa điểm */}
        <div>
          {/* Main Button */}
          <div
            className="flex flex-row justify-between items-center bg-[#309C3E] text-white rounded-md hover:cursor-pointer"
            onClick={togglePopup}
          >
            <div className="flex flex-row px-4 py-2 justify-center items-center space-x-2">
              <FaLocationDot />
              <p>Giao tại: </p>
              <p className="font-bold">{selectedLocation}</p>
            </div>
            <div className="p-1">
              <FaCaretDown />
            </div>
          </div>

          {/* Dropdown Popup */}
          {isOpen && (
            <div className="fixed inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50 ">
              <div className="bg-white rounded-lg shadow-lg">
                {/* Search Bar */}
                <div className="mb-4 bg-[#4CB551] w-full p-2 rounded-t-md flex flex-col space-y-2">
                  <div className="flex flex-row justify-between items-start space-x-4">
                    <p className="text-left text-xs">Chọn tỉnh thành, quận huyện để xem chính xác giá và tồn kho</p>
                    <div className="text-xs">
                      <button
                        className=" p-2 text-white border-white border-[1px] rounded flex flex-row justify-center items-center space-x-1"
                        onClick={togglePopup}
                      >
                        <div>
                          <IoIosClose />
                        </div>
                        <p>Đóng</p>
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-row justify-center items-center space-x-1 bg-white p-2 rounded-md">
                    <div className="text-gray-600">
                      <FiSearch />
                    </div>
                    <input
                      type="text"
                      placeholder="Tìm tỉnh thành, quận huyện, phường xã"
                      className="w-full text-black focus:outline-none"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                {/* Location List */}
                <div className="max-h-48 overflow-y-auto mb-4 text-black grid grid-cols-2 gap-2">
                  {filteredLocations.map(location => (
                    <div
                      key={location}
                      className={`p-2 cursor-pointer ${
                        selectedLocation === location ? 'bg-green-100' : ''
                      } hover:bg-green-50`}
                      onClick={() => handleSelectLocation(location)}
                    >
                      {location}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tìm kiếm */}
        <div className="flex flex-row items-center justify-between bg-white p-2 rounded-md w-[25%]">
          <input
            placeholder={suggestions[placeholderIndex]}
            type="search"
            className="focus:outline-none text-black w-full h-full text-sm"
          />
          <div className="text-[#4CB551] text-lg">
            <CiSearch />
          </div>
        </div>

        {/* Tìm thuốc */}
        <div
          className="flex flex-row items-center w-[8%] bg-[#1B64C3] space-x-1 p-1 rounded-md hover:cursor-pointer"
          onClick={gotoMedFind}
        >
          <div className="text-xs w-[50%]">
            <p>Tra giá thuốc</p>
          </div>
          <div className="w-[50%] text-3xl">
            <AiOutlineFileSearch />
          </div>
        </div>

        {/* Giỏ hàng */}
        <div
          className="flex flex-row items-center justify-between bg-[#309C3E] p-2 rounded-md space-x-1 hover:cursor-pointer"
          onClick={gotoCart}
        >
          <div className="text-2xl ">
            <BsHandbag />
          </div>
          <p className="text-sm">Giỏ hàng</p>
        </div>

        {/* Tài khoản */}
        <div
          className="flex flex-row items-center w-[8%] justify-center bg-[#309C3E] p-1 rounded-md hover:cursor-pointer text-xs"
          onClick={gotoHistory}
        >
          <p>Tài khoản & đơn hàng</p>
        </div>

        {/* Liên hệ */}
        <div>
          <p className="text-sm">Hotline (8:00 - 21:30)</p>
          <p className="font-bold text-[#FFD63A]">1900 1572</p>
        </div>
      </div>

      {/* Menu */}
      <div className="flex flex-row justify-center items-center w-[80%] space-x-4">
        {/* Thực phẩm chức năng */}
        <div className="" onMouseLeave={onClick1}>
          <div
            className="flex flex-row justify-between items-center hover:cursor-pointer space-x-2"
            onMouseEnter={onClick1}
          >
            <p className="text-xs font-bold">THỰC PHẨM CHỨC NĂNG</p>
            <div>
              <IoChevronDownOutline />
            </div>
          </div>
          {isHidden && (
            <div
              className="h-auto z-10 flex flex-col justify-start items-start absolute bg-white rounded-md shadow-md space-y-1"
              onMouseLeave={onClick1}
            >
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 rounded-t-md w-full" onClick={gotoTPCN}>
                <p className="text-[#309C3E] font-bold">XEM TẤT CẢ CÁC THỰC PHẨM CHỨC NĂNG</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Vitamin và khoáng chất</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex" onClick={gotoBGTN}>
                <p className="text-black text-sm font-bold">Bổ gan, thanh nhiệt</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Bổ não</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Bổ phế, hô hấp</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Bổ trợ xương khớp</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Hỗ trợ tiêu hoá</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Kẹo ngậm, viên ngậm</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Làm đẹp, giảm cân</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Dầu cá, bổ mắt</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Thảo dược tự nhiên</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Hỗ trợ tim mạch</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Hỗ trợ tiểu đường</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Tăng sinh lý, bổ thận</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Hỗ trợ trị ung thư</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Hỗ trợ trị giãn tĩnh mạch, trĩ, táo bón</p>
              </div>
            </div>
          )}
        </div>

        {/* Thiết bị, dụng cụ y tế */}
        <div className="" onMouseLeave={onClick2}>
          <div
            className="flex flex-row justify-between items-center hover:cursor-pointer space-x-2"
            onMouseEnter={onClick2}
          >
            <p className="text-xs font-bold">THIẾT BỊ, DỤNG CỤ Y TẾ</p>
            <div>
              <IoChevronDownOutline />
            </div>
          </div>
          {isHidden2 && (
            <div
              className="h-auto z-10 flex flex-col justify-start items-start absolute bg-white rounded-md shadow-md space-y-1"
              onMouseLeave={onClick2}
            >
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 rounded-t-md w-full" onClick={gotoEquipment}>
                <p className="text-[#309C3E] font-bold">XEM TẤT CẢ THIẾT BỊ, DỤNG CỤ Y TẾ</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Miếng dán, dụng cụ giảm đau, hạ sốt</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Bông gòn, băng gạc, găng tay</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Nước muối, dung dịch sát trùng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Khẩu trang</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Máy đo SpO2</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Máy đo huyết áp</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Máy đo, que thử đường huyết</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Que thử thai, rụng trứng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Máy xông khí dung</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Nhiệt kế</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Vớ, đai y khoa</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Mắt kính, tấm chắn giọt bắn</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Cân sức khỏe</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Máy massage xung điện</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Các dụng cụ khác</p>
              </div>
            </div>
          )}
        </div>

        {/* Dược mỹ phẩm */}
        <div className="" onMouseLeave={onClick3}>
          <div
            className="flex flex-row justify-between items-center hover:cursor-pointer space-x-2"
            onMouseEnter={onClick3}
          >
            <p className="text-xs font-bold">DƯỢC MỸ PHẨM</p>
            <div>
              <IoChevronDownOutline />
            </div>
          </div>
          {isHidden3 && (
            <div
              className="h-auto z-10 flex flex-col justify-start items-start absolute bg-white rounded-md shadow-md space-y-1"
              onMouseLeave={onClick3}
            >
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 rounded-t-md w-full">
                <p className="text-[#309C3E] font-bold">XEM TẤT CẢ DƯỢC MỸ PHẨM</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Mỹ phẩm giá sốc</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Dưỡng da, dưỡng môi</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Trị mụn, ngừa sẹo, mờ thâm</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Kem, sữa rửa mặt</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Kem, xịt chống nắng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Mặt nạ</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Tẩy trang</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Toner và xịt khoáng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Dưỡng thể</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Tẩy tế bào chết</p>
              </div>
            </div>
          )}
        </div>

        {/* Chăm sóc cá nhân */}
        <div className="" onMouseLeave={onClick4}>
          <div
            className="flex flex-row justify-between items-center hover:cursor-pointer space-x-2"
            onMouseEnter={onClick4}
          >
            <p className="text-xs font-bold">CHĂM SÓC CÁ NHÂN</p>
            <div>
              <IoChevronDownOutline />
            </div>
          </div>
          {isHidden4 && (
            <div
              className="h-auto z-10 flex flex-col justify-start items-start absolute bg-white rounded-md shadow-md space-y-1"
              onMouseLeave={onClick4}
            >
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 rounded-t-md w-full">
                <p className="text-[#309C3E] font-bold">XEM TẤT CẢ CHĂM SÓC CÁ NHÂN</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Sữa bột</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Chăm sóc mắt, tai, mũi, họng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Chăm sóc răng miệng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Chăm sóc toàn thân</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Chăm sóc vùng kín</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Bao cao su, gel bôi trơn</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Chăm sóc tay, chân</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Kem, xịt chống côn trùng</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Dầu, tinh dầu</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Gội, xả, dưỡng tóc</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Thực phẩm, đồ uống</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Khăn giấy, khăn ướt</p>
              </div>
            </div>
          )}
        </div>

        {/* Chăm sóc trẻ em */}
        <div className="" onMouseLeave={onClick5}>
          <div
            className="flex flex-row justify-between items-center hover:cursor-pointer space-x-2"
            onMouseEnter={onClick5}
          >
            <p className="text-xs font-bold">THỰC PHẨM CHỨC NĂNG</p>
            <div>
              <IoChevronDownOutline />
            </div>
          </div>
          {isHidden5 && (
            <div
              className="h-auto z-10 flex flex-col justify-start items-start absolute bg-white rounded-md shadow-md space-y-1"
              onMouseLeave={onClick5}
            >
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 rounded-t-md w-full">
                <p className="text-[#309C3E] font-bold">XEM TẤT CẢ CHĂM SÓC TRẺ EM</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Khẩu trang cho bé</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Tinh dầu trẻ em</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Phấn thơm, kem chống hăm</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Sữa bột cho bé</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Đánh răng cho bé</p>
              </div>
              <div className="hover:cursor-pointer hover:bg-[#E8F2EA] p-2 w-full flex">
                <p className="text-black text-sm font-bold">Dầu gội, sữa tắm cho bé</p>
              </div>
            </div>
          )}
        </div>

        <div className="hover:cursor-pointer" onClick={gotoHealth}>
          <p className="text-xs font-bold">GÓC SỨC KHỎE</p>
        </div>

        <div className="flex flex-row items-center justify-between space-x-2 hover:cursor-pointer">
          <div>
            <FaLocationDot />
          </div>
          <p className="text-xs font-bold">CHUỖI 326 NHÀ THUỐC</p>
        </div>
      </div>
    </div>
  )
}

export default Header
