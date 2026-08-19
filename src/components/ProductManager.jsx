import { useState } from "react";

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState("");

  const addProduct = () => {
    if (newProduct === "") return;
    setProducts([...products, newProduct]);
    setNewProduct("");
  };

  const deleteProduct = (index) => {
    const updatedProducts = products.filter((_, i) => i !== index);
    setProducts(updatedProducts);
  };

  return (
    <div style={{ width: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center" }}>Product Manager</h2>

      <input
        type="text"
        placeholder="Enter product"
        value={newProduct}
        onChange={(e) => setNewProduct(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px", fontSize: "16px" }}
      />

      <button
        onClick={addProduct}
        style={{ width: "100%", padding: "10px", backgroundColor: "green", color: "white", border: "none", borderRadius: "5px" }}
      >
        Add Product
      </button>

      <div style={{ marginTop: "20px" }}>
        {products.map((product, index) => (
          <div
            key={index}
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px", marginBottom: "10px", backgroundColor: "#f2f2f2", borderRadius: "5px" }}
          >
            <span>{product}</span>

            <button
              onClick={() => deleteProduct(index)}
              style={{ backgroundColor: "red", color: "white", border: "none", padding: "6px 10px", borderRadius: "5px" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductManager