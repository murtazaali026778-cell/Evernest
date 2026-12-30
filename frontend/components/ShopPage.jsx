import  { useEffect, useState } from "react";
import Product from "./Product";
import { useInView} from 'react-intersection-observer'
import { SortedProducts } from "../queryoptions/Queries";
import Loader from "./loader";
import '../pages/Travel.css'

const ShopPage = ({ page, type,admin }) => {
  const {inView,ref} = useInView()
  const [PTR, setPTR] = useState("");

  
  const HandleClick = (value) =>{
    setPTR(value)
  }
    const {data,isPending,hasNextPage,fetchNextPage,isFetchingNextPage,isError,error} = SortedProducts(PTR,type)
    
    
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  },[]);

  useEffect(()=>{

    
    if (inView&&hasNextPage&&!isFetchingNextPage) {
      fetchNextPage()
    }
  },[hasNextPage,inView,isFetchingNextPage,fetchNextPage])


const Products = data?.pages.flatMap(
  (page) => page.Product
) ?? [];



  return (
    <main className="couples-collection">
      <div className="collection-breadcrumbs">
        <span>Shop</span>

        <span>/</span>
        <span className="current-page">{page}</span>
      </div>

      <h1 className="collection-title">{page}</h1>

      

      <div className="collection-filters"></div>

      <div className="collection-sort">
        <div className="sort-options">
          <button
           className={PTR === "" ? "active sort-button" : "sort-button"}
            onClick={() => {
            setPTR('')
            }}
          >
            Newest
          </button>
          <button
           className={PTR === "lowToHigh" ? "active sort-button" : "sort-button"}
            onClick={() => {
              HandleClick('lowToHigh')
            }}
          >
            Price, low to high
          </button>
          <button
          className={PTR === "HighToLow" ? "active sort-button" : "sort-button"}
            onClick={() => {
             
              HandleClick('HighToLow')
            }}
          >
            Price, high to low
          </button>
        </div>
      </div>

      <section
       
  className={Products?.length === 0? "nope" : "collection-products"}

      >
        {console.log(Products)}
        
      
  {isPending ? (
   <Loader />
  ) : Products.length === 0 ? (
    <div className="nope">
      No Product available at that moment
    </div>
  ) : (
    Products.map((p) => (
      
      <Product
        key={p.id}
        name={p.name}
        price={p.price}
        image={p.pic}
        id={p.id}
        admin={admin}
      />
    ))
  )}
 

      {isError && error.message}

      </section>

         {!isPending && Products.length > 0 && (
        <div ref={ref} style={{ height: "20px", margin: "20px 0", textAlign: "center" }}>
          {isFetchingNextPage
            ? <Loader />
            : hasNextPage
            ? "Loading more..."
            : "No more Products"}
        </div>
      )}
    </main>
  );
};

export default ShopPage;
