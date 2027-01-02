import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { fetchNewArrivals } from "../API/ProductAPI";
import { arrangeProduct } from "../API/ProductAPI";
import { fetchSpecificProduct } from '../API/ProductAPI';
import { HandleDatafromForm } from "../API/OrderAPI";
import { AddProductFunction, DeleteOrderFuncction, DeleteProductFunction, Login, LogoutFunction, readOrders, refresh, signUp, UpdatedOrder } from "../API/AuthAPI";

export const NewArrivalProducts = () =>{
  return useQuery({
    queryKey:['New Arrival'],
    queryFn:fetchNewArrivals
  })
}

export const SortedProducts = (PTR,type) =>{
  return useInfiniteQuery({
        queryKey:["ArrangedProducts",PTR,type],
        queryFn:({pageParam})=>arrangeProduct(type,PTR,pageParam),
        initialPageParam:1,
        getNextPageParam:(last,all)=>{
          let Product = last.Product
          
          const data = all.map((e)=>e.Product)
          if (Array.isArray(Product)&&Product.length>= 20 &&Array.isArray(data)) {
           
            return data.length+1
          }
          
          return  undefined
        }
  })
}

export const getSpecificProduct = (id,bool=true) =>{
  
  return useQuery({
  queryKey: ["SpecificProduct",id],
  queryFn: ()=> {
    return fetchSpecificProduct(id)},
  enabled:bool && !!id
})
}

export const  SignupUser = () =>{
  
  
  return useMutation({
    mutationFn:signUp
  })

}

export const  LoginUser = () =>{
  
  
  return useMutation({
    mutationFn:Login
  })

}
export const refreshQuery = () =>{
  return useQuery({
    queryKey:["AccessToken"],
    queryFn:refresh
  })
}
export const SubmitFormData = () =>{
  
  return useMutation({
    mutationFn :  HandleDatafromForm,
    onError:(res)=>{
      console.log(res?.data?.message);
      
    }
  })
}

export const AddORProduct = () =>{
  
  return useMutation({
    mutationFn :  AddProductFunction
  })
}

export const DeletewProduct = () =>{
  return useMutation({
    mutationFn:DeleteProductFunction
  })
}

export const ReadOrderQuery = (Token) =>{
  return useInfiniteQuery({
    queryKey:["Orders"],
    queryFn:({pageParam})=>readOrders(pageParam,Token),
    initialPageParam:1,
    getNextPageParam:(lastPage, allPages)=>{
      
         if (!lastPage || lastPage.length < 10) {
      return undefined;
    }

    return allPages.length + 1;
  
        }
  })
}

export const DeletewOrder = () =>{
  return useMutation({
    mutationFn:DeleteOrderFuncction
  })
}

export const queryUpdateOrder = () =>{
  return useMutation({
    mutationFn:UpdatedOrder
  })
}

export const LogoutQuery =  () =>{
  return useMutation({
    mutationFn:LogoutFunction
  })
}




// Orders