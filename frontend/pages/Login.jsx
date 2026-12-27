
import  { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { LoginUser } from "../queryoptions/Queries";
import Form from "../components/Form";


export default function Login() {const [error, seterror] = useState('')
  const Navigate = useNavigate()
  const mutation = LoginUser()
  const [data, setdata] = useState({
    email:'',
    password:''
  })
// OWNER_EMAIL=murtazaali026778@gmail.com
// OWNER_PASSWORD=MurtazaKing
  const handler = (e) =>{
    e.preventDefault()
   
    
    mutation.mutate(data,{
      onError:(error)=>{
        seterror(error.response?.data?.message)
      },
      onSuccess:()=>{
        Navigate('/admin')
      }
    })


  }
 return (<Form Forward={"Sign Up"} link={'/signupforadmin'} handler={handler} setdata={setdata} usedFor={"Log in"} mutation={mutation} data={data} error={error}/>)
}
