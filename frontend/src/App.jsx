import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import HeroSpotlight from '../components/HeroSpotlight'
import {Routes,Route}  from 'react-router-dom'
import Home from '../pages/Home'
import ShopFooter from '../components/ShopFooter'
import PrivacyPolicy from '../pages/Privacy'
import Terms from '../pages/Terms'
import TravelShop from '../pages/TravelShop'
import Flasks from '../pages/Flasks'
import Tumblers from '../pages/Tumblers'
import Bought from '../pages/Bought'
import Checckout from '../pages/Checckout'
import Contact from '../pages/Contacr'
import AllProduct from '../pages/AllProduct'
import Order from '../pages/Order'
import AboutSection from '../pages/About'

const App = () => {
  
  return (
   <>
   <Navbar />
   <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/policies/privacy' element={<PrivacyPolicy />} />
    <Route path='/travel' element={<TravelShop />} />
    <Route path='/thermal-flasks' element={<Flasks />} />
    <Route path='/Tumblers' element={<Tumblers />} />
    <Route path='/policies/termsandconditions' element={<Terms />} />
    <Route path='/product/:id' element={<Bought />} />
    <Route path='/checkout/:checkout?' element={<Checckout />} />
    <Route path='/contact' element={<Contact />} />
    <Route path='/shop' element={<AllProduct />} />
   <Route path='/order/:item' element={<Order />} />
   <Route path='/about' element={<AboutSection />} />
    

   </Routes>
   <ShopFooter />
   </>
  )
}

export default App
