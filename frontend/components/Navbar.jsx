import './Navbar.css';
import { useState } from 'react';
import logo from '../src/assets/logo.png';
import { Link } from 'react-router-dom';
import { Menu, Search, ShoppingCart, X } from 'lucide-react';

const Navbar = () => {
  const [open, setopen] = useState(false)
  const toggle = () => setopen((pre) =>!pre)

  
  return (
    <header className="header">
      {open && <div className='overlay' >
        <div className='menu'>
        <div className='innermenu'>
          <div className='upperbtn'>
        <div>MainMenu</div>
        <button className='icon-btn' onClick={toggle}><X size={16} strokeWidth={3} /></button>
        </div>
        <div className='option'>
          Sports
          
        </div>
         <div className='option'>
          Travel
          
        </div>
           <div className='option'>
          School
          
        </div>
        
        </div>
        </div>
        
        </div>}
      <nav className="navbar">
        
         <div className="innernavdiv nav-left">
          <button className="icon-btn" aria-label="Menu" onClick={toggle}>
            <Menu size={20} strokeWidth={2.5} />
          </button>
          <div className='flex'>
          <img src={logo} alt="Evernest Logo" className="nav-logo" />
          <h1 className="nav-title">EVERNEST</h1>
          </div>
           
        </div>
       

        
        <div className="innernavdiv nav-center">
          <Link to='/'>Home</Link>
        <Link to='/shop'>Shop</Link>
          <Link to="/about">About</Link>
          <Link to={'/contact'} > Contact</Link>
       
        </div>

        <div className="innernavdiv nav-right">
         
          <button className="icon-btn" aria-label="Search">
            <Search size={20} strokeWidth={2.5} />
          </button>
            <button className="icon-btn" aria-label="Search">
            <ShoppingCart size={20} strokeWidth={2.5} />
          </button>
        </div>
       
      </nav>


      
    </header>
  );
};

export default Navbar;