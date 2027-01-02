import { useEffect } from "react";
import "./Checkout.css";
import { useParams,useNavigate } from "react-router-dom";
import Summary from "../components/Summary";
import { useState } from "react";
import EmptyCart from "../components/EmptyCart";
import { getSpecificProduct, SubmitFormData } from "../queryoptions/Queries";

import MobileSummary from "../components/MobileSummary";
import Loader from '../components/loader'

export default function Checkout() {
  
 
  const { checkout } = useParams();
   let ArrayOfIds =  checkout? checkout.split('-') : []
  const bool = ArrayOfIds.length === 1
  const Quantity = JSON.parse(localStorage.getItem("count")) ;
  
    const { data,  isPending } = getSpecificProduct(checkout,bool);
  const navigate = useNavigate();
  const JSONEDObj = localStorage.getItem("Cart")
  const Items = JSONEDObj ? JSON.parse(JSONEDObj) : []
  const mutation = SubmitFormData();
  const [formData, setformData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    address: "",
    area: "",
    city: "",
    postalCode: "",
    whatsappNo: 0,
  });
 const cart = JSON.parse(localStorage.getItem("Cart")) || [];


const AllProductSumPrice = {
  price: cart.reduce((pehla, dosra) => pehla + Number(dosra.price), 0),
  shipping:300
};






  let ids = [];

  if (!bool) {
    let newArray = cart?.map((e) => ({
      Quantity: Number(e.Quantity),
      id: Number(e.id),
    }));
   
    
    ids.push(...newArray);
    
  } else {
   
    ids.push(
      {
        Quantity: Number(Quantity),
        id: Number(checkout),
      },
    );
  }
  
    
  const payload = {
      
      
       Information: {
        email: formData.email,
        name: formData.first_name + " " + formData.last_name,
        address: formData.address,
        city: formData.city,
        whatsAppNumber: formData.whatsappNo,
        ...(formData.postalCode && { PostalCode: formData.postalCode }),
        ...(formData.area && { Locality: formData.area }),
      },
      id: ids
     
    }
  const HandleSubmit = (e) => {
    e.preventDefault();
    
    
    mutation.mutate(payload,{
      onSuccess:()=>{
        navigate(`/order/${checkout}`)
      },
      onError:(e)=>{
        console.log(e,e.message,e?.response?.data);
        alert(e.message)
      }
    });

    
  };
   
    
  useEffect(() => {
    
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, []);

  if (!checkout) {
    return <EmptyCart />;
  }
  // if (isPending) {
  //   return <Loader />;
  // }
 
  if (isPending && bool) {
    return(<Loader />)
  }

  if (checkout) {
    return (
   
      <div className="checkout-page-wrapper">
               {" "}
       
        <div className="checkout-grid">
                   {" "}
          <details className="mobile-summary-accordion">
                       {" "}
            <summary className="mobile-summary-toggle">
                           {" "}
              <span className="mobile-toggle-left">
                                              {" "}
                <span>Order summary ({Quantity} item)</span>               {" "}
                <svg
                  className="chevron-icon"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                                    <polyline points="6 9 12 15 18 9" />       
                         {" "}
                </svg>
                             {" "}
              </span>
                                           {" "}
              <span className="mobile-toggle-price">
                              {bool ? "PKR " + data?.Product[0]?.price  : "PKR"+AllProductSumPrice.price}          
                 {" "}
              </span>
                         {" "}{console.log("Data",mutation.data)}
            </summary>
                       {" "}
            <div className="mobile-summary-content">
                           {" "}
              {bool ? (<div className="summary-product-row">
                               {" "}
                <div className="summary-product-info">
                                   {" "}
                  <div className="summary-img-wrapper">
                                       {" "}
                    <img
                      src={data?.Product[0]?.pic}
                      alt="Skmei 2271 Dual Time Watch"
                      className="summary-img"
                    />
                                       {" "}
                    <span className="summary-qty-badge">1</span>               
                     {" "}
                  </div>
                                   {" "}
                  <span className="summary-product-title">
                                        {data?.Product[0]?.name}               
                     {" "}
                  </span>
                                 {" "}
                </div>
                               {" "}
                <span className="summary-product-price">{data?.Product[0].price}</span> 
                           {" "}
              </div>):(Array.isArray(cart)&&cart.map((e)=>{
                return (<div className="summary-product-row">
                               {" "}
                <div className="summary-product-info">
                                   {" "}
                  <div className="summary-img-wrapper">
                                       {" "}
                    <img
                      src={e.pic}
                      alt="Skmei 2271 Dual Time Watch"
                      className="summary-img "
                    />
                                       {" "}
                    <span className="summary-qty-badge">{e.Quantity}</span>               
                     {" "}
                  </div>
                                   {" "}
                  <span className="summary-product-title">
                                        {e.name}               
                     {" "}
                  </span>
                                 {" "}
                </div>
                               {" "}
                <span className="summary-product-price">{e.price}</span> 
                           {" "}
              </div>)
             
              })) }
             {bool ? <MobileSummary Product={data?.Product[0]}/>:<MobileSummary Product={AllProductSumPrice}/>}
                           {" "}
              
                         {" "}
            </div>
                     {" "}
          </details>
                   {" "}
          <form className="checkout-form-column" onSubmit={HandleSubmit}>
                       {" "}
            <section className="checkout-card">
                            <h2 className="section-heading">Contact</h2>       
                   {" "}
              <div className="form-group">
                               {" "}
                <label className="field-label" htmlFor="email">
                                    Email address                {" "}
                </label>
                               {" "}
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="checkout-input"
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      email: e.target.value,
                    }));
                  }}
                  value={formData.email}
                  required
                />
                               {" "}
                <p className="field-helper">
                                    Your confirmation and any delivery updates
                  go here.                {" "}
                </p>
                             {" "}
              </div>
                         {" "}
            </section>
                       {" "}
            <section className="checkout-card">
                            <h2 className="section-heading">Delivery</h2>       
                   {" "}
              <p className="section-subtext">We deliver all across Pakistan.</p>
                           {" "}
              <div className="form-row-two">
                               {" "}
                <div className="form-group">
                                   {" "}
                  <label className="field-label" htmlFor="firstName">
                                        First name                  {" "}
                  </label>
                                   {" "}
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    className="checkout-input"
                    required
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        first_name: e.target.value,
                      }));
                    }}
                    value={formData.first_name}
                  />
                                 {" "}
                </div>
                               {" "}
                <div className="form-group">
                                   {" "}
                  <label className="field-label" htmlFor="lastName">
                                        Last name                  {" "}
                  </label>
                                   {" "}
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    className="checkout-input"
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        last_name: e.target.value,
                      }));
                    }}
                    value={formData.last_name}
                  />
                                 {" "}
                </div>
                             {" "}
              </div>
                           {" "}
              <div className="form-group">
                               {" "}
                <label className="field-label" htmlFor="address">
                                    Address                {" "}
                </label>
                               {" "}
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="House / flat number, street"
                  className="checkout-input"
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      address: e.target.value,
                    }));
                  }}
                  value={formData.address}
                  required
                />
                             {" "}
              </div>
                           {" "}
              <div className="form-group">
                               {" "}
                <label className="field-label" htmlFor="area">
                                    Area / locality (optional)              
                   {" "}
                </label>
                               {" "}
                <input
                  id="area"
                  name="area"
                  type="text"
                  placeholder="e.g. Gulshan-e-Iqbal Block 5, DHA Phase 6"
                  className="checkout-input"
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      area: e.target.value,
                    }));
                  }}
                  value={formData.area}
                />
                               {" "}
                <p className="field-helper">
                                    Start typing and pick your area: the city
                  and postal code fill                   in for you.            
                     {" "}
                </p>
                             {" "}
              </div>
                           {" "}
              <div className="form-row-two">
                               {" "}
                <div className="form-group">
                                   {" "}
                  <label className="field-label" htmlFor="city">
                                        City                  {" "}
                  </label>
                                   {" "}
                  <input
                    id="city"
                    name="city"
                    type="text"
                    className="checkout-input"
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        city: e.target.value,
                      }));
                    }}
                    value={formData.city}
                    required
                  />
                                 {" "}
                </div>
                               {" "}
                <div className="form-group">
                                   {" "}
                  <label className="field-label" htmlFor="postalCode">
                                        Postal code (optional)                
                     {" "}
                  </label>
                                   {" "}
                  <input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    className="checkout-input"
                    onChange={(e) => {
                      setformData((pre) => ({
                        ...pre,
                        postalCode: e.target.value,
                      }));
                    }}
                    value={formData.postalCode}
                  />
                                   {" "}
                  <p className="field-helper">Five digits, e.g. 75300.</p>     
                           {" "}
                </div>
                             {" "}
              </div>
                           {" "}
              <div className="form-group">
                               {" "}
                <label className="field-label" htmlFor="whatsapp">
                                    WhatsApp number                {" "}
                </label>
                               {" "}
                <input
                  id="whatsapp"
                  name="whatsapp"
                  type="tel"
                  placeholder="03XX XXXXXXX"
                  className="checkout-input"
                  required
                  onChange={(e) => {
                    setformData((pre) => ({
                      ...pre,
                      whatsappNo: e.target.value,
                    }));
                  }}
                  value={formData.whatsappNo}
                />
                               {" "}
                <p className="field-helper">
                                    For delivery updates and the rider. A
                  Pakistani mobile, e.g.                   0300 1234567 or +92
                  300 1234567.                {" "}
                </p>
                             {" "}
              </div>
                         {" "}
            </section>
                        {/* Shipping Method Section */}           {" "}
            <section className="checkout-card">
                            <h2 className="section-heading">Shipping method</h2>
                           {" "}
              <div className="option-box selected">
                               {" "}
                <div className="option-header">
                                   {" "}
                  <div className="radio-title-group">
                                       {" "}
                    <input
                      type="radio"
                      name="shipping"
                      defaultChecked
                      className="native-radio"
                    />
                                       {" "}
                    <div>
                                           {" "}
                      <div className="option-title">Standard delivery</div>     
                                     {" "}
                      <div className="option-subtitle">2–4 working days</div>   
                                     {" "}
                    </div>
                                     {" "}
                  </div>
                                   {" "}
                  <span className="option-price">PKR 300</span>             
                   {" "}
                </div>
                             {" "}
              </div>
                         {" "}
            </section>
                       {" "}
            <section className="checkout-card">
                            <h2 className="section-heading">Payment</h2>       
                   {" "}
              <div className="payment-options-list">
                               {" "}
                <label className="option-box clickable">
                                   {" "}
                  <div className="radio-title-group align-top">
                                       {" "}
                    <input
                      type="radio"
                      name="payment"
                      required
                      value="cod"
                      defaultChecked
                      className="native-radio"
                    />
                                       {" "}
                    <div>
                                           {" "}
                      <div className="option-title">Cash on delivery</div>     
                                     {" "}
                      <div className="option-description">
                                                Pay the rider in cash when your
                        order arrives. Nothing                         is paid
                        now — please keep the exact amount ready.              
                               {" "}
                      </div>
                                         {" "}
                    </div>
                                     {" "}
                  </div>
                                 {" "}
                </label>
                             {" "}
              </div>
                         {" "}
            </section>
                        {console.log(mutation.data)}       {" "}
            <div className="submit-section">
                           {" "}
              <p className="error">
                                {mutation.isError && mutation.error.message}   
                         {" "}
              </p>
                           {" "}
              <button
                type="submit"
                disabled={mutation.isPending}
                className="complete-order-btn"
              >
                       {mutation.isPending ? "Submitting..." : "Complete order"}                       {" "}
              </button>
                           {" "}
              <p className="submit-note">
                                Placing the order holds the stock for you. You
                pay the rider in                 cash when it arrives; nothing
                is taken online.              {" "}
              </p>
                         {" "}
            </div>
                     {" "}
          </form>
                   {" "}
          <aside className="desktop-summary-column">
                       {" "}
            <div className="checkout-card sticky-summary">
                            <h2 className="section-heading">Your order</h2>     
                     {" "}
           {bool ? (<div className="summary-product-row">
                               {" "}
                <div className="summary-product-info">
                                   {" "}
                  <div className="summary-img-wrapper">
                                       {" "}
                    <img
                      src={data?.Product[0]?.pic}
                      alt="Skmei 2271 Dual Time Watch"
                      className="summary-img"
                    />
                                       {" "}
                    <span className="summary-qty-badge">{Quantity}</span>       
                             {" "}
                  </div>
                                   {" "}
                  <span className="summary-product-title">
                                        {data?.Product[0]?.name}               
                     {" "}
                  </span>
                                 {" "}
                </div>
                               {" "}
                <span className="summary-product-price">
                                    PKR {data?.Product[0]?.price}             
                   {" "}
                </span>
                             {" "}
              </div>):(Array.isArray(cart)&&cart.map((e)=>{
                
                
                
                return (<div className="summary-product-row">
                               {" "}
                <div className="summary-product-info">
                                   {" "}
                  <div className="summary-img-wrapper">          {" "}
                    <img
                      src={e.pic}
                      alt="Skmei 2271 Dual Time Watch"
                      className="summary-img"
                    />
                                       {" "}
                    <span className="summary-qty-badge">{e.Quantity}</span>       
                             
                  </div>
                                   {" "}
                  <span className="summary-product-title">
                                        {e.name}               
                     {" "}
                  </span>
                                 {" "}
                </div>
                               {" "}
                <span className="summary-product-price">
                                    PKR {e.price}             
                   {" "}
                </span>
                             {" "}
              </div>)
              })) }   
                           {bool ? <Summary Product={data?.Product[0]} /> : <Summary Product={AllProductSumPrice}/> }         
               {" "}
            </div>
                     {" "}
          </aside>
                 {" "}
        </div>
             {" "}
      </div>
    );
  }
}
