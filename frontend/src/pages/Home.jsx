import React from 'react'
import Header from '../components/Header'
import SpecialityBox from '../components/SpecialityBox'
import TopDoc from '../components/TopDoc'
import Banner from '../components/Banner'
import Reviews from '../components/Reviews'

const Home = () => {
  return (
    <div>
      <Header />
      <SpecialityBox />
      <TopDoc />
      <Reviews />
      <Banner />
    </div>
  )
}

export default Home  