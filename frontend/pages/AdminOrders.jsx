import { useContext, useEffect, useState } from 'react'
import Loader from '../components/loader'
import { DeletewOrder, queryUpdateOrder, ReadOrderQuery } from '../queryoptions/Queries'
import { AuthMaincontext } from '../context/AuthContext'
import { useInView} from 'react-intersection-observer'
import OrderDetailsCard from '../components/Orders'



const AdminOrders = () => {
  const [Order, setOrder] = useState([])
  const Token = useContext(AuthMaincontext)
  const {data,hasNextPage,isError,fetchNextPage,isPending,error,isFetchingNextPage} = ReadOrderQuery(Token?.data?.AccessToken)
  const {ref,inView} = useInView()
  const updateOrderMutation = queryUpdateOrder()
  const deleteOrderMutation = DeletewOrder()
 
  useEffect(()=>{
  
    if (hasNextPage&&inView) {
      
      
      fetchNextPage()
    }
    
  },[hasNextPage,inView,fetchNextPage])

  const Delete = (id) =>{
     const payload = {
      Token:Token?.data?.AccessToken,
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
   const info = data?.pages[0]
    if (Array.isArray(info)) {
      setOrder(info)
    }
    
  },[data])

  const Toggle = (id,status) =>{
       if (status === 'complete') return;
      const payload = {
      Token:Token?.data?.AccessToken,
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



  
  if (isPending) {
    return <Loader />
  }
  if (Order.length <1) {
    return (<div style={{textAlign:"center",margin:"20px",}}>No orders yet</div>)
  }

  if (isError) {
       <div className='p-2 text-red text-2xl text-center '> {error?.response?.data?.message || error?.message || "Something went wrong"}</div>
      }
  
  return (
    <>
    <div className='flex  justify-around p-7 shrink-0 flex-wrap '>
     {Order.map((e)=>{
      
      return (<OrderDetailsCard
  orderId={e.id}
  customerName={e?.Information?.name}
  items={e?.Products}
  address={e?.Information?.address}
  locality={e?.Information?.city}
  shippingState={e?.Shipping}
  key={e.id}
  currency={'PKR'}
  onToggleStatus={Toggle}
  onClose={Delete}
/>)
     })}
    </div>

    <div style={{width:"100%",textAlign:"center",margin:"10px"}} ref={ref}>
     
     {isFetchingNextPage&&!isError ? <Loader />: hasNextPage ? null : "No more Orders"}
    </div>
    </>


  )
}

export default AdminOrders