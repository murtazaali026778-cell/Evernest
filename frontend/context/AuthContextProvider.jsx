import  { useEffect } from 'react'
import { refreshQuery } from '../queryoptions/Queries'
import { AuthMaincontext } from './AuthContext'
import { useNavigate } from "react-router-dom";
import Loader from '../components/loader';



const AuthContextProvider = ({children }) => {

  const navigate = useNavigate()
  const {data,isError,isPending} = refreshQuery()
  useEffect(()=>{
    if (isError&&!isPending) {
    navigate('/login')
    }
  },[isError,navigate])  
  if (isPending) {
    return(
     
          <Loader />
      
    )
  }

  return (
    <AuthMaincontext.Provider value={{data, isPending}}>

      {children}

    </AuthMaincontext.Provider>
 
  )
}


export default AuthContextProvider
