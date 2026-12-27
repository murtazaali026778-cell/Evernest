


export default function ProductForm({form,logout,setForm,handler,id}) {
    
 
  return (
    <section className="form-section">
      <div className="section-heading">
        <div>
          <h2>{id ? "Update Product":"Add Product"}</h2>
          <p>Enter product details below</p>
        </div>
        <button className="logout" onClick={logout}>Logout</button>
      </div>

      <form className="product-form" onSubmit={handler}>
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            placeholder="Enter product name"
            required
            onChange={(e)=>{
              setForm((pre)=>({...pre,name:e.target.value}))
            }}
            value={form.name}
          />
        </div>

        <div className="form-group">
          <label>Product Type</label>
          <select   onChange={(e)=>setForm((pre)=>({...pre,type:e.target.value}))} value={form.type}>
            <option value="" disabled>Select type</option>
            <option value="flask">Thermal flasks</option>
            <option value="Tumbler">Tumbler Mug</option>
            <option value="travel">Travel Bottles</option>
          </select>
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            required
            placeholder="Enter price"
            onChange={(e)=>{
              setForm((pre)=>({...pre,price:Number(e.target.value)}))
            }} value={form.price}
          />
        </div>
        <div className="form-group">
        <label>{id ? "keep it  in New arrivals":"Attach it infront of New arrivals"}</label>
          <select   onChange={(e)=>setForm((pre)=>({...pre,IsNewArrival:e.target.value}))} value={form.IsNewArrival}>
            <option value="" disabled>Select type</option>
            <option value={false}>No</option>
            <option value={true}>Yes</option>
       
          </select>

        </div>

        <div className="form-group">
          <label>{id ?"Update(Optional)":"Image of Product" }</label>
          <input type="file" required={!id} accept="image/*"  onChange={(e)=>{setForm((pre)=>({...pre,pic:e.target.files[0]}))}} className="selected"/>
        </div>

        <div className="form-actions">
            <button className="primary-btn">{id ? "Update Product":"+ Add Product"}</button>
          <button type="reset" className="secondary-btn">
            Clear
          </button>
         
        </div>
      </form>
    </section>
  );
}
