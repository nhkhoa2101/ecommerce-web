import { useState } from 'react'
import logo from './logo.svg'
import './App.css'
import TPCNPage from './pages/TPCNPage'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import MedFindPage from './pages/MedFindPage'
import AccountPage from './pages/AccountPage'
import CartPage from './pages/CartPage'
import HealthPage from './pages/HealthPage'
import MedEqmPage from './pages/MedEqmPage'
import ProductPage from './pages/ProductPage'
import BoganThanhnhiet from './pages/TPCN/BGTNPage'
import BGTNPage from './pages/TPCN/BGTNPage'


function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/thuc-pham-chuc-nang" element={<TPCNPage />} />
        <Route path="/tra-cuu-thong-tin-thuoc" element={<MedFindPage/>} />
        <Route path="/lich-mua-hang/dang-nhap" element={<AccountPage/>} />
        <Route path="/gio-hang" element={<CartPage/>} />
        <Route path="/ban-tin-suc-khoe" element={<HealthPage/>} />
        <Route path="/dung-cu-y-te" element={<MedEqmPage/>} />
        <Route path="/san-pham" element={<ProductPage/>} />
        <Route path="/bo-gan-thanh-nhiet" element={<BGTNPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
