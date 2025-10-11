import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'
import BannerHome from '../components/BannerHome'
import CategoryHome from '../components/CategoryHome'
import Coupon from '../components/Coupon'
import CumA from '../components/CumA'
import FamilyMed from '../components/FamilyMed'
import Flashsale from '../components/Flashsale'
import TPCN from '../components/TPCN'
import AuthMed from '../components/AuthMed'
import OtherProduct from '../components/OtherProduct'
import News from '../components/News'
import SearchWord from '../components/SearchWord'

const LandingPage = () => {
  return (
    <div className="bg-[#F5F7FB]">
      <Header />
      
      <BannerHome />
      <CategoryHome />
      <Coupon />
      <CumA/>
      <FamilyMed/>
      <Flashsale/>
      <TPCN/>
      <AuthMed/>
      <OtherProduct/>
      <News/>
      <SearchWord/>

      <DetailHome />
      <Footer />
      <Associate />
    </div>
  )
}

export default LandingPage
