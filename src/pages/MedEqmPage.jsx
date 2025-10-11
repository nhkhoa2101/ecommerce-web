import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'
import BannerEquipment from '../components/BannerEquipment'
import ContentEqm from '../components/ContentEqm'

const MedEqmPage = () => {
  return (
    <div>
        <Header/>
        <BannerEquipment/>
        <ContentEqm/>
        <DetailHome/>
        <Footer/>
        <Associate/>
    </div>
  )
}

export default MedEqmPage