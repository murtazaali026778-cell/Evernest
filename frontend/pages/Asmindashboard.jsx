import { useContext, useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";

import './Admin.css'

import { AuthMaincontext } from "../context/AuthContext";
import { AddORProduct, getSpecificProduct, LogoutQuery } from "../queryoptions/Queries";
import { useNavigate, useParams } from "react-router-dom";
import Confirm from "../components/Confirm";

export default function AdminDashboard() {
 const  logout = LogoutQuery()
    const [Open, setOpen] = useState(false)
    const navigate = useNavigate()
    const mutation = AddORProduct()
  const {data} = useContext(AuthMaincontext)
   const [form, setform] = useState({ name:"", type:"flask",pic:null,Token:data.AccessToken||"", price:0, IsNewArrival:true })
    const initilized =  { name:"", type:"flask",pic:null,Token:data.AccessToken||"", price:0, IsNewArrival:true }
  const {id} = useParams()
   const bool = !!id
  let text = id ? "Updated" : "Added"
    const values =   getSpecificProduct(id,bool)
  let Product = values?.data?.Product?.[0]
  
const Logouthandler = () =>{
  const Confirm = confirm("Are you sure you want to logout")
  if (Confirm) {
    logout.mutate("Logout",{
      onError:(e)=>{
        alert("Logout Failed")
      },
      onSuccess:()=>{
         location.reload()
       
       
      }
    })
    
  }
}
  
  

  useEffect(()=>{

    if (!bool|| values.isPending) return;
   
          if (!Product) return

      setform((pre)=>({
      ...pre,
      name:Product?.name,
      type:Product?.type,
      pic:Product?.pic,
      price:Product?.price,
      IsNewArrival:Product?.IsNewArrival
    }))
  },[id, bool, values.isPending, values.data])


  const handler=(e) =>{
    e.preventDefault()
  mutation.mutate({id:id,bool:bool, name:form.name, type:form.type,pic:form.pic,Token:form.Token, price:form.price, IsNewArrival:form.IsNewArrival },{
    onSuccess:()=>{
      alert(`Product ${text} successfully `)
      navigate('//adminProducts')
    }
  })
   setOpen(true)
   setform(initilized)
  }

    useEffect(() => {
    if (data?.AccessToken) {
      setform((prev) => ({ ...prev, Token: data.AccessToken }));
    }

    
  }, [data?.AccessToken]);


  useEffect(() => {
  if (Open) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }

  return () => {
    document.body.style.overflow = '';
  };
}, [Open]);
  const handleClick =() =>{
    setOpen(false)
    
  }
 
  return (
    <>
  
    <div className={`dashboard`}   >
    
   {Open && (
  <Confirm mutation={mutation} handleClick={handleClick} text={text}/>
)}

     
        
      <main className="main-content">
      

        {/* <section className="stats">
          <div className="stat-card">
            <span>Total Products</span>
            <h2>24</h2>
          </div>
          <div className="stat-card">
            <span>Tumblers</span>
            <h2>14</h2>
          </div>
          <div className="stat-card">
            <span>Mugs</span>
            <h2>10</h2>
          </div>
        </section> */}

        <ProductForm form={form} logout={Logouthandler} setForm={setform} handler={handler} id={bool} />
    
      </main>
    </div>
    </>
  );
}
