
import  { useState } from "react";
import "./Signup.css";

import { useNavigate } from "react-router-dom";
import { SignupUser } from "../queryoptions/Queries.js";
import Form from "../components/Form.jsx";

export default function Signup() {
  const [error, seterror] = useState('')
  const Navigate = useNavigate()
  const mutation = SignupUser()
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
        Navigate('/')
      }
    })


  }
 return (<Form Forward={"Log in"} link={'/login'}handler={handler} setdata={setdata} usedFor={"Sign up"} mutation={mutation} data={data} error={error}/>)
}
