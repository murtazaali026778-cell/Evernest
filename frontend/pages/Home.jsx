import React, { useRef,useEffect, useContext } from 'react'
import HeroSpotlight from '../components/HeroSpotlight'
import B3 from '../src/assets/B3.webp'
import B2 from '../src/assets/BOTTLE2.webp'
import B1 from '../src/assets/BOOTLE1.webp'
import   {useQuery} from '@tanstack/react-query'
import {ChevronLeft, ChevronRight} from 'lucide-react'
import './Home.css'
import Pics from '../components/Pics'

import Product from '../components/Product'
import axios from 'axios'

function Home() {
  const boxRef = useRef(null)
 const scroll = () => {
  if (boxRef.current) {
    boxRef.current.scrollBy({
      left: 300,
      behavior: 'smooth'
    });
  }
};


async function fetchNewArrivals() {
  const response = await axios.get("/api/v1/product?IsNewArrival=true");
  return response.data;
}
const scrollle = () =>{
    if (boxRef.current) {
    boxRef.current.scrollBy({
      left: -300, 
      behavior: 'smooth'
    });
  }

}
 useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, []);


const { data, isError, isPending } = useQuery({
  queryKey: ["NewArrivalProduct"],
  queryFn: fetchNewArrivals
});

const waterBottles = [
  {
    id: 1,
    name: "Matte Olive Insulated Bottle",
    image: "https://images.unsplash.com/photo-1544003484-3cd181d17917?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    price: 34.95
  },
  {
    id: 2,
    name: "Reusable Kraft Paper Tote Bag",
    image: "https://images.unsplash.com/photo-1762681206108-ce20fc3cf7c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    price: 12.50
  },
  {
    id: 3,
    name: "Pure Spring Water 500ml",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504",
    price: 1.99
  },
  {
    id: 4,
    name: "Hibiscus Citrus Iced Tea Set",
    image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8",
    price: 14.00
  },
  {
    id: 5,
    name: "Craft Taproom Tasting Flight",
    image: "https://plus.unsplash.com/premium_photo-1664527305901-db3d4e724d15?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    price: 18.00
  },
  {
    id: 6,
    name: "Turquoise Enameled Dutch Oven",
    image: "https://images.unsplash.com/photo-1530711654140-23ef9ad45094?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    price: 129.99
  }
];


  const pics = [
    {
      id: 1,
      img: B1,
      title: 'Thermal Flasks',
      alt: 'Stainless steel thermal flasks with carry straps',
      link:'/thermal-flasks'
    },
    {
      id: 2,
      img: B2,
      title: 'Tumbler Mugs',
      alt: 'Insulated pastel tumbler mug with handle and straw',
      link:'/Tumblers'
    },
    {
      id: 3,
      img: B3,
      title: 'Travel Bottles',
      alt: 'Portable yellow stainless steel travel bottle with rope strap',
      link:'/travel'
    }
  ]
  
  return (
    <>
 
      <HeroSpotlight />
      <div className='category'>
        <h2 className='categoryText'>
          Shop by category
        </h2>

        <div className='categorylinks mb-6'>
          {pics.map((e) => {
            return (
              <Pics
              link={e.link}
                key={e.id}
                img={e.img}
                title={e.title}
                alt={e.alt}
              />
            )
          })}
        </div>

         <div className='new'>
          <div className='forflex'>
            <span>
          <h4 className='h4arr'>{isError? isError?.message : "New Arrival"}</h4>
          <p className='arr'>The most recent addition to the shop</p>
          </span>
          <span className='flex gap-1 '>
            <span className='box'>
             <ChevronLeft size={15} onClick={scrollle}/>
             </span>
             <span className='box'>
            <ChevronRight size={15} onClick={scroll}/>
            </span>
           
           
          </span>
          </div>
          <div className="productParent" ref={boxRef}>
          {data?.Product.map((b)=>{
            return(<Product name={b.name} price={b.price} image={b.pic} id={b.id}/>)
          })}
              
          </div>
      </div>
      </div>
     
      {/* <Product /> */}
    </>
  )
}

export default Home