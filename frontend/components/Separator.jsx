import { Pen, Trash } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { DeletewProduct } from "../queryoptions/Queries";

import { useState } from "react";

const Separator = ({ image, name, price,admin, id }) => {

  const deleteMutation = DeletewProduct()
  const deletePro = () =>{
    const Sure = confirm('Are you sure you want to delete Product')
   if(Sure){
    deleteMutation.mutate(id,{
      onSuccess:()=>{
        alert("Product deleted Successfully")
        window.location.reload()
      }
    })
   }
   
    
    
  }


  return (
    <>

    
      <div className="wrapperProduct"  style={{ cursor: admin ? 'auto' : 'pointer' }}>
        <img src={image} alt="image" loading="lazy" />
      </div>

      <div className="texts" style={{ cursor: admin ? 'auto' : 'pointer' }}>
        <span className="mini-txt">{"EverNest"}</span>
        <p className="productName">{name}</p>
        <p className="price flex justify-between">
          {" "}
          {"PKR " + price}{" "}
          {admin&&(<> <div className="flex gap-3">
          <Link to={`/admin/${id}`}>
            <button className="logoPen">
              <Pen size={15} />
            </button>
          </Link>
          <div>
           <button className="logoPen" onClick={deletePro}>
             <Trash size={15} />
            </button>
          </div>
          </div></>)}
         
        </p>
        <div></div>
      </div>
    </>
  );
};

export default Separator;
