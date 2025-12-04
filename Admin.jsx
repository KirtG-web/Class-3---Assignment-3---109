import { useState } from "react";

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [coupons, setCoupons] = useState([
    { code: "NOV29", discount: "15%" },
    { code: "DEC1", discount: "10%" },
  ]);

  // --- Product State ---
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");

  // --- Coupon State ---
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const newProduct = { title, category, image, price };
    setProducts([...products, newProduct]);

    setTitle("");
    setCategory("");
    setImage("");
    setPrice("");
  };

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const newCoupon = { code, discount: `${discount}%` };
    setCoupons([...coupons, newCoupon]);

    setCode("");
    setDiscount("");
  };

  return (
    <div>
      <h1 className="text-center mb-5">Store Administration</h1>

      <div className="row">

        {/* Products Form */}
        <div className="col-md-6">
          <div className="card p-4 mb-4">
            <h3>Add Products</h3>

            <form onSubmit={handleProductSubmit}>
              <label>Title</label>
              <input className="form-control mb-2"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Category</label>
              <input className="form-control mb-2"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />

              <label>Image (URL)</label>
              <input className="form-control mb-2"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />

              <label>Price</label>
              <input className="form-control mb-3"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />

              <button className="btn btn-dark w-100">Save Product</button>
            </form>
          </div>

          <h4>Products List:</h4>
          {products.length === 0 ? (
            <p>There are no products</p>
          ) : (
            <ul className="list-group">
              {products.map((p, i) => (
                <li key={i} className="list-group-item">
                  {p.title} — ${p.price}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Coupons Form */}
        <div className="col-md-6">
          <div className="card p-4 mb-4">
            <h3>Add Coupons</h3>

            <form onSubmit={handleCouponSubmit}>
              <label>Code</label>
              <input className="form-control mb-2"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />

              <label>Discount (%)</label>
              <input className="form-control mb-3"
                type="number"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
              />

              <button className="btn btn-dark w-100">Save Coupon</button>
            </form>
          </div>

          <h4>Coupons List:</h4>
          <ul className="list-group">
            {coupons.map((c, i) => (
              <li key={i} className="list-group-item">
                {c.code} — {c.discount}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
