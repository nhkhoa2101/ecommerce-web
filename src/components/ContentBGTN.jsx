import React, { useState } from 'react'
import bgtn from '../components/data/bgtn'
import { TbCategory } from 'react-icons/tb'
import { FaChevronDown } from 'react-icons/fa6'

const ContentBGTN = () => {
  const [activeTab, setActiveTab] = useState('all') // State for tab switching
  const [activeTab2, setActiveTab2] = useState('all') // State for tab switching
  const [activeTab3, setActiveTab3] = useState('all') // State for tab switching

  const filteredBGTN = bgtn.filter(items => {
    const categoryMatch = activeTab === 'all' || items.category === activeTab
    const itemMatch = activeTab2 === 'all' || items.item === activeTab2
    const brandMatch = activeTab3 === 'all' || items.brand === activeTab3
    return categoryMatch && itemMatch && brandMatch
  })

  const filteredBGTN2 = bgtn.filter(items => {
    if (activeTab2 === 'all') return true
    return items.item === activeTab2 // Assuming 'category' field exists in each item
  })

  const [visibleCount, setVisibleCount] = useState(10) // Initially show 5 products

  const hiddenCount = bgtn.length - visibleCount

  const showMoreProducts = () => {
    setVisibleCount(prevCount => prevCount + 5) // Show 5 more products on click
  }

  function setAll() {
    setActiveTab('all')
    setActiveTab2('all')
    setActiveTab3('all')
  }
  return (
    <div className="w-full flex justify-center items-center mt-5">
      <div className="w-[80%] flex flex-col justify-center items-center">
        <div className="w-full justify-start text-3xl space-x-2">
          <span>{bgtn.length}</span>
          <span>Sản phẩm bổ gan, thanh nhiệt</span>
        </div>
        <div className="flex flex-wrap space-x-2 mb-6 mt-5">
          <div
            className={`flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={setAll}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer hover:border-[1px] hover:border-green-500 rounded-full p-1 ${
                activeTab === 'all' ? ' border-green-500 border-[1px] text-green-500' : 'bg-white '
              }`}
            >
              <div className="text-5xl">
                <TbCategory />
              </div>
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'all' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Tất cả <br /> sản phẩm
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('may-xong-khi-dung')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'may-xong-khi-dung' ? ' border-green-500 text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11268/0004May-xong-khi-dung-120x120.png"
                alt=""
              />
            </div>
            <div
              className={`text-sm hover:text-green-500 ${activeTab === 'may-xong-khi-dung' ? ' text-green-500' : ''}`}
            >
              <p className="text-center">
                Máy xông khí <br />
                dung
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('khau-trang')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'khau-trang' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/5872/0010Khau-trang-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'khau-trang' ? ' text-green-500' : ''}`}>
              <p className="text-center">Khẩu trang</p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('dd-sat-trung')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'dd-sat-trung' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/3913/dung-dich-sat-trung-120x120.jpg"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'dd-sat-trung' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Nước muối, <br /> dung dịch <br />
                sát trùng
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('giam-dau-ha-sot')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'giam-dau-ha-sot' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/12181/mieng-dan-giam-dau-ha-sot-120x120.jpg"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'giam-dau-ha-sot' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Miếng dán, <br /> dụng cụ giảm <br />
                đau, hạ sốt
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('can-suc-khoe')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'can-suc-khoe' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/7859/Can-suc-khoe-m-27-02-2020.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'can-suc-khoe' ? ' text-green-500' : ''}`}>
              <p className="text-center">Cân sức khỏe</p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('spO2')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'spO2' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11266/0008May-do-spo2-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'spO2' ? ' text-green-500' : ''}`}>
              <p className="text-center">Máy đo SpO2</p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('duong-huyet')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'duong-huyet' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11299/0006May-do-que-thu-duong-huyet-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'duong-huyet' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Máy đo, que thử <br /> đường huyết
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('huyet-ap')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'huyet-ap' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11298/0007May-do-huyet-ap-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'huyet-ap' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Máy đo
                <br />
                huyết áp
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('thu-thai')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'thu-thai' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdnv2.tgdd.vn/mwg-static/common/Category/11300/23/25/23259663ae3d8088dece0f7736c7bbed.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'thu-thai' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Que thử thai,
                <br />
                rụng trứng
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('nhiet-ke')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'nhiet-ke' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11301/0003Nhiet-ke-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'nhiet-ke' ? ' text-green-500' : ''}`}>
              <p className="text-center">Nhiệt kế</p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('dai-y-khoa')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'dai-y-khoa' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11267/0002Vo-dai-y-khoa-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'dai-y-khoa' ? ' text-green-500' : ''}`}>
              <p className="text-center">Vớ, đai y khoa</p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('may-massage')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'may-massage' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdnv2.tgdd.vn/mwg-static/common/Category/13378/ff/dd/ffdd3da45c1f2136e84393d6e4e80478.jpg"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'may-massage' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Máy massage <br /> xung điện
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('mat-kinh')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'mat-kinh' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11421/0001Mat-kinh-tam-chan-giot-ban-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'mat-kinh' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Mắt kính, tấm <br /> chắn giọt bắn
              </p>
            </div>
          </div>
          <div
            className={` flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab('dung-cu-khac')}
          >
            <div
              className={` hover:text-green-500 hover:cursor-pointer rounded-full flex justify-center items-center  `}
            >
              <img
                className={` w-[50%] border-[1px]  hover:border-green-500 rounded-full ${
                  activeTab === 'dung-cu-khac' ? ' border-green-500 border-[1px] text-green-500' : 'border-white '
                }`}
                src="https://cdn.tgdd.vn/Category/11302/0000Cac-dung-cu-khac-120x120.png"
                alt=""
              />
            </div>
            <div className={`text-sm hover:text-green-500 ${activeTab === 'dung-cu-khac' ? ' text-green-500' : ''}`}>
              <p className="text-center">
                Mắt kính, tấm <br /> chắn giọt bắn
              </p>
            </div>
          </div>
        </div>

        <div className="w-full flex justify-start items-center">
          <p className="text-2xl">{bgtn.length} Sản phẩm thiết bị, dụng cụ y tế</p>
        </div>

        <div className="w-full flex flex-wrap space-x-2 items-center justify-start mt-5 space-y-2">
          <div className="hover:cursor-pointer" onClick={setAll}>
            <p>Tìm kiếm nhiều: </p>
          </div>
          <div
            className={`flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab2('bang-gac')}
          >
            <div
              className={`text-sm hover:text-green-500 hover:border-green-500 border-[1px] rounded-lg p-2 ${
                activeTab2 === 'bang-gac' ? ' text-green-500 border-green-500' : 'border-gray-300'
              }`}
            >
              <p className="text-center">Bặng gạc</p>
            </div>
          </div>
          <div
            className={`flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab2('que-thu-duong-huyet')}
          >
            <div
              className={`text-sm hover:text-green-500 hover:border-green-500 border-[1px] rounded-lg p-2 ${
                activeTab2 === 'que-thu-duong-huyet' ? ' text-green-500 border-green-500' : 'border-gray-300'
              }`}
            >
              <p className="text-center">Que thử đường huyết</p>
            </div>
          </div>
          <div
            className={`flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab2('bang-ca-nhan')}
          >
            <div
              className={`text-sm hover:text-green-500 hover:border-green-500 border-[1px] rounded-lg p-2 ${
                activeTab2 === 'bang-ca-nhan' ? ' text-green-500 border-green-500' : 'border-gray-300'
              }`}
            >
              <p className="text-center">Bặng cá nhân</p>
            </div>
          </div>
          <div
            className={`flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab2('tui-chuom')}
          >
            <div
              className={`text-sm hover:text-green-500 hover:border-green-500 border-[1px] rounded-lg p-2 ${
                activeTab2 === 'tui-chuom' ? ' text-green-500 border-green-500' : 'border-gray-300'
              }`}
            >
              <p className="text-center">Túi chườm</p>
            </div>
          </div>
          <div
            className={`flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
            onClick={() => setActiveTab2('con')}
          >
            <div
              className={`text-sm hover:text-green-500 hover:border-green-500 border-[1px] rounded-lg p-2 ${
                activeTab2 === 'con' ? ' text-green-500 border-green-500' : 'border-gray-300'
              }`}
            >
              <p className="text-center">Cồn</p>
            </div>
          </div>

          <div className="w-full flex flex-wrap justify-start items-center space-x-2">
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('omron')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'omron' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-123044.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('urgo')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'urgo' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-123036.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('microlife')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'microlife' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-123030.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('acon')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'acon' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-122909.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('biohealth')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'biohealth' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-123112.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('dr.med')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'dr.med' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-122922.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('terrapharm')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'terrapharm' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-122929.jpg"
                alt=""
              />
            </div>
            <div
              className={`w-[70px] flex flex-col rounded-lg justify-start items-center hover:text-green-500 hover:cursor-pointer space-y-2 `}
              onClick={() => setActiveTab3('vinh-phuc')}
            >
              <img
                className={` hover:border-green-500 border-[1px] rounded-lg p-2 ${
                  activeTab3 === 'vinh-phuc' ? '  border-green-500' : 'border-gray-300'
                }`}
                src="https://cdn.tgdd.vn/Category/Quicklink/9922/10/071023-123020.jpg"
                alt=""
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4 mt-5">
          {filteredBGTN.slice(0, visibleCount).map(item => (
            <div
              key={item.id}
              className="flex flex-col justify-center w-full border-[1px] rounded-md hover:border-[#4CB551] transition-all duration-300 hover:shadow-md"
            >
              <div className="flex flex-col h-[90%]">
                <div className="px-4">
                  <img className="w-full" src={item.image} alt="" />
                </div>
                <div className="w-full px-2">
                  <div className="w-[50%] bg-[#E8F1FB] text-xs text-[#1F4E95]">{item.quantity}</div>
                </div>
                <div className="px-2 mt-2">
                  <p className="text-left text-sm truncate">{item.title}</p>
                </div>
                <div className="flex flex-row px-2 mt-2">
                  <div className="flex flex-row text-red-500">
                    <p className="font-bold">{item.price}</p>
                    <p className="text-xs">₫</p>
                  </div>
                  <div>
                    <p>/{item.type}</p>
                  </div>
                </div>
              </div>
              <div className="w-full p-2 mt-10 hover:cursor-pointer">
                <div className="bg-[#4CB551] text-white text-center p-2 rounded-md">
                  <p className="text-xs">Thêm vào giỏ thuốc</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {hiddenCount > 0 && (
          <button
            onClick={showMoreProducts}
            className="mt-4 px-20 py-2 text-green-500 border border-green-500 rounded hover:bg-green-500 hover:text-white transition"
          >
            <div className="flex flex-row justify-center items-center space-x-2">
              <span>
                Xem thêm <span className="font-bold">{hiddenCount}</span> sản phẩm
              </span>
              <span className="text-sm font-thin">
                <FaChevronDown />
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  )
}

export default ContentBGTN
