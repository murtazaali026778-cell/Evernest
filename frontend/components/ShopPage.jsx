import  { useEffect, useState } from "react";
import Product from "./Product";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const ShopPage = ({ page, Products,type }) => {
  const Act = (e) => {
    setPTR(e);
  };
  const [PTR, setPTR] = useState("");

  const URL = type === 'all'? '/api/v1/product?all=true' : `/api/v1/product?type=${type}` ;
  const HandleClick = (value) =>{
    setPTR(value)
  }


  const arrange = async () => {
    const IfIncludeSearch = PTR.length != 0 ?'&search=' : ''
    const ArrangedData = await axios.get((URL+ IfIncludeSearch+String(PTR).toLowerCase()).trim())

    return ArrangedData.data
    }

    const {data,isFetching,refetch} = useQuery({
      queryKey:["ArrangedProducts",PTR,type],
      queryFn:arrange,
     
    })
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  },[]);

  const item = data?.Product ?? Products ?? []
  return (
    <main className="couples-collection">
      <div className="collection-breadcrumbs">
        <span>Shop</span>

        <span>/</span>
        <span className="current-page">{page}</span>
      </div>

      <h1 className="collection-title">{page}</h1>

      <p className="product-count">{Products?.length} Tumblers</p>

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
       
  className={Products?.length === 0 ? "nope" : "collection-products"}

      >
        {item?.length == 0 ? (
          <div className="nope">No Prduct available at that moment</div>
        ) : (
          item.map((p) => {
          return  <Product key={p?.id} name={p?.name} price={p?.price} image={p?.pic} id={p?.id} />
          })
        )}

        {/* IsNewArrival
: 
true
PublicPicId
: 
"mm9khypgzqgheihwyed8"
id
: 
1797337565768
name
: 
"Exclusive"
pic
: 
"https://res.cloudinary.com/palc1ekb/image/upload/v1797337555/mm9khypgzqgheihwyed8.jpg"
price
: 
1000
type
: 
"sports"
__v
: 
0
_id
:  */}

      </section>
    </main>
  );
};

export default ShopPage;
