import { useState } from "react";

function Admin() {
  // Products state
  const [productName, setProductName] = useState("");
  const [productCategory, setProductCategory] = useState("");
  const [productImage, setProductImage] = useState("");
  const [productPrice, setProductPrice] = useState(0);
  const [products, setProducts] = useState([]);

  // Coupons state
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [coupons, setCoupons] = useState([
    { code: "NOV29", discount: 15 },
    { code: "DEC01", discount: 10 },
  ]);

  // Save product
  const saveProduct = () => {
    if (!productName) return;
    const newProduct = {
      name: productName,
      category: productCategory,
      image: productImage,
      price: productPrice,
    };
    setProducts([...products, newProduct]);
    setProductName("");
    setProductCategory("");
    setProductImage("");
    setProductPrice(0);
  };

  // Save coupon
  const saveCoupon = () => {
    if (!couponCode) return;
    const newCoupon = { code: couponCode, discount: couponDiscount };
    setCoupons([...coupons, newCoupon]);
    setCouponCode("");
    setCouponDiscount(0);
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-5">Store Administration</h1>

      <div className="row">
        {/* Left Column - Products */}
        <div className="col-md-6 mb-4">
          <h3>Add Products</h3>
          <section className="p-4 border rounded bg-light d-flex flex-column justify-content-between" style={{ minHeight: "350px" }}>
            <div>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  className="form-control"
                  value={productCategory}
                  onChange={(e) => setProductCategory(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Image (URL)</label>
                <input
                  type="text"
                  className="form-control"
                  value={productImage}
                  onChange={(e) => setProductImage(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Price ($)</label>
                <input
                  type="number"
                  className="form-control"
                  value={productPrice}
                  onChange={(e) => setProductPrice(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="d-flex justify-content-center align-items-center">
              <button className="btn btn-dark" onClick={saveProduct}>
                Save Product
              </button>
            </div>
          </section>

          {/* Products List under the box */}
          <h5 className="mt-3">Products List:</h5>
          {products.length === 0 ? (
            <p>There are no products.</p>
          ) : (
            <ul className="list-group">
              {products.map((product, index) => (
                <li key={index} className="list-group-item text-start">
                  {product.name} - {product.category} - ${product.price.toFixed(2)}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right Column - Coupons */}
        <div className="col-md-6 mb-4">
          <h3>Add Coupons</h3>
          <section className="p-4 border rounded bg-light d-flex flex-column justify-content-between" style={{ minHeight: "250px" }}>
            <div>
              <div className="mb-3">
                <label className="form-label">Code</label>
                <input
                  type="text"
                  className="form-control"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Discount (%)</label>
                <input
                  type="number"
                  className="form-control"
                  value={couponDiscount}
                  onChange={(e) => setCouponDiscount(Number(e.target.value))}
                />
              </div>
            </div>
            <div className="d-flex justify-content-center align-items-center">
              <button className="btn btn-dark" onClick={saveCoupon}>
                Save Coupon
              </button>
            </div>
          </section>

          {/* Coupons List under the box */}
          <h5 className="mt-3">Coupons List:</h5>
          {coupons.length === 0 ? (
            <p>There are no coupons.</p>
          ) : (
            coupons.map((coupon, index) => (
              <input
                key={index}
                type="text"
                className="form-control mb-2 text-start"
                value={`${coupon.code} - ${coupon.discount}%`}
                readOnly
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;
