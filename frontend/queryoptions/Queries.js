import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import { fetchNewArrivals } from "../API/ProductAPI";
import { arrangeProduct } from "../API/ProductAPI";
import { fetchSpecificProduct } from '../API/ProductAPI';
import { HandleDatafromForm } from "../API/OrderAPI";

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
        getNextPageParam:(last,all)=>{
          return Array.isArray(last)&& last.length == 20 ? all.length + 1 : undefined
        }
  })
}

export const getSpecificProduct = (id,bool=true) =>{
  console.log(!!id,bool)
  return useQuery({
  queryKey: ["SpecificProduct",id],
  queryFn: ()=> {
    return fetchSpecificProduct(id)},
  enabled:bool && !!id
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