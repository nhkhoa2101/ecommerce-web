import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'
import ContentHealth from '../components/ContentHealth'

const HealthPage = () => {
  return (
    <div>
        <Header/>
        <ContentHealth/>

        <DetailHome/>
        <Footer/>
        <Associate/>
    </div>
  )
}

export default HealthPage