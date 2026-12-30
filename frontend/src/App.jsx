import React, { Suspense, lazy } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'

import Navbar from '../components/Navbar'
import ShopFooter from '../components/ShopFooter'
import AuthContextProvider from '../context/AuthContextProvider'
import Sidebar from '../components/Sidebar'
import OfflineBanner from '../components/Offline'
import Loader from '../components/loader'

const Home = lazy(() => import('../pages/Home'))
const PrivacyPolicy = lazy(() => import('../pages/Privacy'))
const Terms = lazy(() => import('../pages/Terms'))
const TravelShop = lazy(() => import('../pages/TravelShop'))
const Flasks = lazy(() => import('../pages/Flasks'))
const Tumblers = lazy(() => import('../pages/Tumblers'))
const Bought = lazy(() => import('../pages/Bought'))
const Checckout = lazy(() => import('../pages/Checckout'))
const Contact = lazy(() => import('../pages/Contacr'))
const AllProduct = lazy(() => import('../pages/AllProduct'))
const Order = lazy(() => import('../pages/Order'))
const AboutSection = lazy(() => import('../pages/About'))
const NotFound = lazy(() => import('../pages/NotFound'))
const Cart = lazy(() => import('../pages/Cart'))
const Login = lazy(() => import('../pages/Login'))
const ThankYouCard = lazy(() => import('../pages/Thanks'))
const Signup = lazy(() => import('../pages/Signup'))
const AdminDashboard = lazy(() => import('../pages/Asmindashboard'))
const AuthorProducts = lazy(() => import('../pages/AuthorProducts'))
const AdminOrders = lazy(() => import('../pages/AdminOrders'))

const SpecificRoutes = () => {
  return (
    <AuthContextProvider>
      <div className="layout">
        <Sidebar />
        <main className="content-area">
          <Outlet />
        </main>
      </div>
    </AuthContextProvider>
  )
}

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <ShopFooter />
    </>
  )
}

const App = () => {
  if (!navigator.onLine) {
    return <OfflineBanner />
  }

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/policies/privacy' element={<PrivacyPolicy />} />
          <Route path='/travel' element={<TravelShop />} />
          <Route path='/thermal-flasks' element={<Flasks />} />
          <Route path='/Tumblers' element={<Tumblers />} />
          <Route path='/policies/termsandconditions' element={<Terms />} />
          <Route path='/product/:id' element={<Bought />} />
          <Route path='/checkout/:checkout?' element={<Checckout />} />
          <Route path='/thankyou' element={<ThankYouCard />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/shop' element={<AllProduct />} />
          <Route path='/order/:item' element={<Order />} />
          <Route path='/about' element={<AboutSection />} />
          <Route path='/cart' element={<Cart />} />
        </Route>

        <Route path='/signupforadmin' element={<Signup />} />
        <Route path='/login' element={<Login />} />

        <Route element={<SpecificRoutes />}>
          <Route path='/adminProducts' element={<AuthorProducts />} />
          <Route path='/admin/:id?' element={<AdminDashboard />} />
          <Route path='/orderstodeliver' element={<AdminOrders />} />
        </Route>

        <Route path='*' element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

export default App
