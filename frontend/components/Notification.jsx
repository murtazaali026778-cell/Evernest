import React from 'react'
import './Notification.css'
import { LineChart } from 'lucide-react'
import { Link } from 'react-router-dom'

const NotificationPro = () => {

   
  return (

    <div className='containerNotify'>
      <div>Added to Checkout</div>
      <Link to={'/cart'}>
      <button className='view'>view cart</button>
      </Link>
    </div>
  )
}

export default NotificationPro
