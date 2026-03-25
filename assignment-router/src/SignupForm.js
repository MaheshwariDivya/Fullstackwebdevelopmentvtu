import React, { useState } from "react";

function SignupForm() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      setMsg("⚠ Fill all fields");
      return;
    }

    setMsg("✅ Signup successful!");
    setFormData({ name: "", email: "", password: "" });
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #ff9a9e, #fad0c4)"
    }}>
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "15px"
      }}>
        <h1>📝 Signup</h1>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name"
            value={formData.name}
            onChange={(e)=>setFormData({...formData,name:e.target.value})} />

          <input name="email" placeholder="Email"
            value={formData.email}
            onChange={(e)=>setFormData({...formData,email:e.target.value})} />

          <input name="password" type="password" placeholder="Password"
            value={formData.password}
            onChange={(e)=>setFormData({...formData,password:e.target.value})} />

          <button type="submit">Sign Up</button>
        </form>

        <p>{msg}</p>
      </div>
    </div>
  );
}

export default SignupForm;