import '../pages/Admin.css'
import { NavLink,Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Evernest<span>.</span></h2>

      <p className="menu-label">MENU</p>

      <nav>
        <NavLink to='/admin' className={({isActive})=>(isActive ? "active" : "")}>Dashboard</NavLink>
        <NavLink to='/adminProducts' className={({isActive})=>(isActive ? "active" : "")}>Products</NavLink>
       
        <NavLink to='/orderstodeliver' className={({isActive})=>(isActive ? "active" : "")}>Orders</NavLink>
        <Link to={'/'}>View site</Link>
      </nav>

   
    </aside>
  );
}
