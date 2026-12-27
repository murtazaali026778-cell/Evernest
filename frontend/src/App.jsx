
import Navbar from '../components/Navbar'

import {Routes,Route, Outlet}  from 'react-router-dom'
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
import NotFound from '../pages/NotFound'
import Cart from '../pages/Cart'
import Login from '../pages/Login'
import ThankYouCard from '../pages/Thanks'

import Signup from '../pages/Signup'
import AddProduct from '../pages/AddProduct'

import AuthContextProvider from '../context/AuthContextProvider'
import AdminDashboard from '../pages/Asmindashboard'
import Sidebar from '../components/Sidebar'
import AuthorProducts from '../pages/AuthorProducts'
import AdminOrders from '../pages/AdminOrders'
import OfflineBanner from '../components/Offline'

const SpecificRoutes = () =>{
  return(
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

const Layout = () =>{
  return(
    <>
    <Navbar />
    <Outlet />
    <ShopFooter />
    </>
  )
}
const App = () => {
  if (!navigator.onLine) {
    return (<OfflineBanner />)
  }
  return (
   <>
  
   <Routes>
    <Route element={<Layout />} >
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
     <Route path='/signupforadmin'  element={<Signup />} />
     <Route path='/login' element={<Login />} />


    <Route element={<SpecificRoutes />}>
      <Route path='/adminProducts' element={<AuthorProducts /> } />
      <Route path='/admin/:id?' element={<AdminDashboard/>}/>
      <Route path='/orderstodeliver' element={<AdminOrders/>}/>
    </Route>
     
    <Route path='*' element={<NotFound />} />

   </Routes>
   
   </>
  )
}

export default App
