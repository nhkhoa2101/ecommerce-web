import React from 'react'

const Footer = () => {
  return (
    <div className="w-full flex flex-col justify-center items-center bg-white border-b-[1px]">
      <div className="w-[80%] flex flex-row justify-center items-start mt-10 space-x-10">
        <div className="w-full space-y-4 text-left text-gray-600">
          <div>
            <p className="font-bold">TỔNG ĐÀI</p>
          </div>
          <div className="space-y-2 text-sm">
            <p>
              <span>Gọi mua (8:00 - 21:30):</span>
              <span className="text-blue-500 font-bold"> 1900 1572</span>
            </p>
            <p>
              <span>Khiếu nại (8:00 - 21:30):</span>
              <span className="text-blue-500 font-bold"> 1900 1275</span>
            </p>
          </div>
        </div>
        <div className="w-full space-y-4 text-left text-gray-600">
          <div>
            <p className="font-bold">HỆ THỐNG NHÀ THUỐC</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="hover:cursor-pointer">Hệ thống 326 nhà thuốc</p>
            <p className="hover:cursor-pointer">Nội quy nhà thuốc</p>
            <p className="hover:cursor-pointer">Chất lượng phục vụ</p>
            <p className="hover:cursor-pointer">Chính sách đổi trả, bảo hành</p>
            <p className="hover:cursor-pointer">Tích điểm Quà tặng VIP</p>
          </div>
        </div>
        <div className="w-full space-y-4 text-left text-gray-600">
          <div>
            <p className="font-bold">HỖ TRỢ KHÁCH HÀNG</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="hover:cursor-pointer">Điều kiện giao dịch chung</p>
            <p className="hover:cursor-pointer">Hướng dẫn mua hàng online</p>
            <p className="hover:cursor-pointer">Chính sách giao hàng</p>
            <p className="hover:cursor-pointer">Chính sách thanh toán</p>
            <p className="hover:cursor-pointer">Lịch sử đơn hàng</p>
            <p className="hover:cursor-pointer">Đăng ký bán hàng CTV chiết khấu cao</p>
          </div>
        </div>
        <div className="w-full space-y-4 text-left text-gray-600">
          <div>
            <p className="font-bold">HỖ TRỢ KHÁCH HÀNG</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="hover:cursor-pointer">Điều kiện giao dịch chung</p>
            <p className="hover:cursor-pointer">Hướng dẫn mua hàng online</p>
            <p className="hover:cursor-pointer">Chính sách giao hàng</p>
          </div>
          <div>
            <p className="font-bold hover:cursor-pointer">BỆNH VIỆN</p>
          </div>
        </div>
      </div>
      <div className="w-[80%] flex flex-row justify-start items-center space-x-20 border-b border-gray-600 py-10">
        <div className="text-left">
          <div>
            <p className="font-bold">KẾT NỐI VỚI CHÚNG TÔI</p>
          </div>
          <div className="flex flex-row space-x-4 py-4">
            <div className="w-[40px] h-[40px] hover:cursor-pointer">
              <img src="https://cdn-icons-png.flaticon.com/128/5968/5968764.png" alt="" />
            </div>
            <div className="w-[40px] h-[40px] hover:cursor-pointer">
              <img src="https://cdn-icons-png.flaticon.com/128/3670/3670147.png" alt="" />
            </div>
            <div className="w-[40px] h-[40px] hover:cursor-pointer">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Icon_of_Zalo.svg/800px-Icon_of_Zalo.svg.png"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="text-left">
          <div>
            <p className="font-bold">KẾT NỐI VỚI CHÚNG TÔI</p>
          </div>
          <div className="flex flex-row space-x-4 py-4 items-center justify-center">
            <div className="w-[100px] h-[40px] hover:cursor-pointer">
              <img src="https://webmedia.com.vn/images/2021/09/logo-da-thong-bao-bo-cong-thuong-mau-xanh.png" alt="" />
            </div>
            <div className="w-[100px] h-[40px] hover:cursor-pointer">
              <img src="https://tinnhiemmang.vn/storage/photos/shares/CetificateTrust/sys_basic_2x.png" alt="" />
            </div>
            <div className="w-[100px] h-[40px] hover:cursor-pointer">
              <img src="https://www.dmca.com/img/dmca-website-logo-2022.png" alt="" />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex justify-center items-center text-left text-xs py-5">
        <div className="w-[80%]">
          <p>
            Công Ty Cổ Phần Dược Phẩm An Khang Pharma. GPDKKD: 0314587300 do sở KH & ĐT TP.HCM cấp ngày 21/08/2017. Trụ
            sở chính: 128, Trần Quang Khải, P.Tân Định, Quận.1, TP.HCM. Giấy phép thiết lập trang thông tin điện tử tổng
            hợp số 03/GP-STTTT ngày 21/02/2023 cấp bởi Sở Thông Tin và Truyền Thông TP.HCM. Địa chỉ liên hệ và gửi chứng
            từ: Lô T2-1.2, Đường D1, Đ. D1, P.Tân Phú, TP.Thủ Đức, TP.Hồ Chí Minh. Email: cskh@nhathuocankhang.com. Chịu
            trách nhiệm nội dung: Huỳnh Văn Tốt. hotrotmdt@thegioididong.com.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Footer
