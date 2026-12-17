
import axios from 'axios'
import ShopPage from '../components/ShopPage'
import { useQuery } from '@tanstack/react-query'


const AllProduct = () => {

  // const fetchAll = async() =>{
  //   const response =await  axios.get('/api/v1/product?all=true')
    
    
  //   return response.data

  // }


  // const {data} = useQuery({
  //   queryKey:["AllProducts"],
  //   queryFn:fetchAll
  // })
  
  return (
     <ShopPage page='Shop EverThing' type='all'/>
  )
}

export default AllProduct
