
import axios from 'axios'
import ShopPage from '../components/ShopPage'
import { useQuery } from '@tanstack/react-query'


const AllProduct = () => {

  const fetchAll = async() =>{
    const response =await  axios.get('/api/v1/product?all=true')
    console.log(response.data);
    
    return response.data

  }


  const {data} = useQuery({
    queryKey:["AllProducts"],
    queryFn:fetchAll
  })
  let product = []
  return (
     <ShopPage page='Shop EverThing' Products={data?.Product} type='all'/>
  )
}

export default AllProduct
