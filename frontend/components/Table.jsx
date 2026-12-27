
const products = [
  {
    id: 1,
    name: "Classic Flask",
    type: "Tumblers",
    price: "Rs. 1,500",
  },
  {
    id: 2,
    name: "Coffee Mug",
    type: "Mug",
    price: "Rs. 850",
  },
  {
    id: 3,
    name: "Steel Tumbler",
    type: "Tumblers",
    price: "Rs. 1,200",
  },
];

export default function ProductTable() {
  return (
    <section className="table-section">
      <div className="section-heading">
        <div>
          <h2>All Products</h2>
          <p>Manage your product inventory</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Type</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>#{product.id}</td>
                <td>{product.name}</td>
                <td>
                  <span className="type-badge">
                    {product.type}
                  </span>
                </td>
                <td>{product.price}</td>
                <td>
                  <div className="action-buttons">
                    <button className="view-btn">View</button>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
