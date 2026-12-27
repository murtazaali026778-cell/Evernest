import { useContext, useEffect, useState } from 'react'

import { DeletewOrder, queryUpdateOrder, ReadOrderQuery } from '../queryoptions/Queries'
import { AuthMaincontext } from '../context/AuthContext'
import OrderDetailsCard from '../components/Orders'
import { Loader } from 'lucide-react'


const AdminOrders = () => {
  const [Order, setOrder] = useState([])
  const {data} = useContext(AuthMaincontext)
  const Orders = ReadOrderQuery(data?.AccessToken)
  const updateOrderMutation = queryUpdateOrder()
  const deleteOrderMutation = DeletewOrder()
 

  const Delete = (id) =>{
 
     const payload = {
      Token:data?.AccessToken,
      id:id
    }
    const sure = confirm("Are you sure you want to Remove the data")
    if (sure) {
       deleteOrderMutation.mutate(payload,{
      onSuccess:()=>{
        
        location.reload()
        
      },
      onError:(e)=>{
        alert(e?.response?.message||e.message||"Some thing went wrong")
      }
    })

    
    }
   

  }
  useEffect(()=>{
    if (Array.isArray(Orders?.data?.Orders)) {
      setOrder(Orders?.data?.Orders)
    }
    
  },[Orders])

  const Toggle = (id,status) =>{
       if (status === 'Success') return;
      const payload = {
      Token:data?.AccessToken,
      id:id
    }
    const sure = confirm("Mark  as delivered")
    if (sure) {
      updateOrderMutation.mutate(payload,{
        onSuccess:()=>{
         
          location.reload()
          
        },
        onError:(e)=>{
          alert(e.message)
        }
      })
    }
    
  }




  if (Orders.isPending) {
    return <Loader />
  }

  if (Order.length <1) {
    return (<div className='nope'>No orders yet</div>)
  }
  
  return (
    <div className='flex  justify-around p-7 shrink-0 flex-wrap '>
     {Order.map((e)=>{
     
      return (<OrderDetailsCard
  orderId={e.id}
  customerName={e?.Information?.name}
  items={e?.Products}
  address={e?.Information?.address}
  locality={e?.Information?.city}
  shippingState={"Success"}
  key={e.id}
  currency={'PKR'}
  onToggleStatus={Toggle}
  onClose={Delete}
/>)
     })}
    </div>
  )
}

export default AdminOrders