
import { refreshQuery } from '../queryoptions/Queries'
import { AuthMaincontext } from './AuthContext'
import { Navigate, useLocation } from "react-router-dom";
import Loader from '../components/loader';



const AuthContextProvider = ({children }) => {
  const loction = useLocation()

  const {data,isError,isPending} = refreshQuery()
  console.log(status);
  
  if (isError && !isPending && loction.pathname !== '/login'&&navigator.onLine) {
   return <Navigate to={'/login'} />
  }
 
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
