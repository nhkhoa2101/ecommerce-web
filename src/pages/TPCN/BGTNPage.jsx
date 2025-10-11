import React from 'react'
import Header from '../../components/Header'
import DetailHome from '../../components/DetailHome'
import Footer from '../../components/Footer'
import Associate from '../../components/Associate'
import ContentBGTN from '../../components/ContentBGTN'

const BGTNPage = () => {
  return (
    <div>
        <Header/>
        <ContentBGTN/>

        <DetailHome/>
        <Footer/>
        <Associate/>

    </div>
  )
}

export default BGTNPage