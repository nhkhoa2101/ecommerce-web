import React from 'react'
import Header from '../components/Header'
import DetailHome from '../components/DetailHome'
import Footer from '../components/Footer'
import Associate from '../components/Associate'
import Product from '../components/Product'
import RelevantMeds from '../components/RelevantMeds'

const ProductPage = () => {
  return (
    <div>
        <Header/>
        <Product/>
        <RelevantMeds/>

        <DetailHome/>
        <Footer/>
        <Associate/>
    </div>
  )
}

export default ProductPage