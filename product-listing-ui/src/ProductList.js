import React, { useState } from "react";

function ProductList() {
  const productsData = [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      category: "Electronics",
      img: "https://cdn-icons-png.flaticon.com/512/1041/1041916.png"
    },
    {
      id: 2,
      name: "Smartphone",
      price: 20000,
      category: "Electronics",
      img: "https://cdn-icons-png.flaticon.com/512/15/15874.png"
    },
    {
      id: 3,
      name: "T-Shirt",
      price: 500,
      category: "Clothing",
      img: "https://cdn-icons-png.flaticon.com/512/892/892458.png"
    },
    {
      id: 4,
      name: "Shoes",
      price: 1500,
      category: "Clothing",
      img: "https://cdn-icons-png.flaticon.com/512/2589/2589903.png"
    },
    {
      id: 5,
      name: "Watch",
      price: 3000,
      category: "Accessories",
      img: "https://cdn-icons-png.flaticon.com/512/747/747310.png"
    }
  ];

  const [category, setCategory] = useState("All");

  const filteredProducts =
    category === "All"
      ? productsData
      : productsData.filter((p) => p.category === category);

  return (
    <div style={{ fontFamily: "Arial" }}>
      
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(90deg, #ff512f, #dd2476)",
        padding: "15px 30px",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2>🛍️ ShopEasy</h2>
        <input
          type="text"
          placeholder="Search products..."
          style={{
            padding: "8px",
            borderRadius: "20px",
            border: "none",
            width: "250px"
          }}
        />
        <h3>🛒 Cart</h3>
      </div>

      {/* HERO */}
      <div style={{
        background: "linear-gradient(135deg, #36d1dc, #5b86e5)",
        color: "white",
        padding: "40px",
        textAlign: "center"
      }}>
        <h1>🔥 Big Sale is Live!</h1>
        <p>Up to 50% OFF on all products</p>
      </div>

      {/* FILTERS */}
      <div style={{ textAlign: "center", margin: "20px" }}>
        {["All", "Electronics", "Clothing", "Accessories"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              margin: "10px",
              padding: "10px 20px",
              borderRadius: "25px",
              border: "none",
              background: category === cat ? "#ff512f" : "#eee",
              color: category === cat ? "white" : "#333",
              fontWeight: "bold",
              cursor: "pointer",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div style={{
        padding: "20px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "25px"
      }}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            textAlign: "center",
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            transition: "0.3s"
          }}>
            
            <img
              src={product.img}
              alt={product.name}
              style={{ width: "100px", marginBottom: "15px" }}
            />

            <h3>{product.name}</h3>

            <p style={{
              color: "#ff512f",
              fontWeight: "bold",
              fontSize: "18px"
            }}>
              ₹{product.price}
            </p>

            <p style={{ color: "gray" }}>{product.category}</p>

            <button style={{
              marginTop: "10px",
              padding: "10px 15px",
              background: "linear-gradient(90deg, #ff512f, #dd2476)",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer"
            }}>
              Add to Cart 🛒
            </button>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div style={{
        background: "#222",
        color: "white",
        textAlign: "center",
        padding: "15px",
        marginTop: "20px"
      }}>
        <p>© 2026 ShopEasy | Made with ❤️</p>
      </div>

    </div>
  );
}

export default ProductList;