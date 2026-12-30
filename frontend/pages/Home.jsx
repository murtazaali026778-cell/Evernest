import  { useRef,useEffect,useCallback } from 'react'
import HeroSpotlight from '../components/HeroSpotlight'

import B3 from '../src/assets/B3.webp'
import B2 from '../src/assets/BOTTLE2.webp'
import B1 from '../src/assets/BOOTLE1.webp'
import {ChevronLeft, ChevronRight} from 'lucide-react'
import './Home.css'
import Pics from '../components/Pics'

import Product from '../components/Product'


import { NewArrivalProducts } from '../queryoptions/Queries'
import Loader from '../components/loader'

function Home() {
  const boxRef = useRef(null)


const scrollRight = useCallback(() => {
  boxRef.current?.scrollBy({ left: 300, behavior: 'smooth' });
}, []);

const scrollLeft = useCallback(() => {
  boxRef.current?.scrollBy({ left: -300, behavior: 'smooth' });
}, []);
 useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, []);


const { data, isError, isPending ,error} = NewArrivalProducts()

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
             <ChevronLeft size={15} onClick={scrollLeft}/>
             </span>
             <span className='box'>
            <ChevronRight size={15} onClick={scrollRight}/>
            </span>
           
           
          </span>
          </div>
          <div className="productParent" ref={boxRef}>
            {isPending && <Loader />}
            {isError && error.message}
          {data?.Product.map((b)=>{
            return(<Product name={b.name} key={b.id} price={b.price} image={b.pic} id={b.id}/>)
          })}
              
          </div>
      </div>
      </div>
     
     
    </>
  )
}

export default Home