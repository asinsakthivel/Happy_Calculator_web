import React, { useState } from "react";
import "./UserLogin.css";
import Image from "../photos/logo.jpg";
import { Link } from "react-router-dom";
import axios from "axios";

const UserRegister = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/users/register", formData);
      localStorage.setItem("token", response.data.token);
      alert("User Registration Success ✅");
      console.log("Registered User:", response.data.user);
    } catch (err) {
      alert("User Registration Failed ❌");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="login-wrapper">
      <header className="login-header text-center py-3">
        <h1>Happy Calculator</h1>
      </header>
      <h4 className="user text-center py-3">User Registration</h4>

      <div className="container-fluid login-page">
        <div className="row justify-content-center align-items-center min-vh-100 pt-0">
          <div className="col-md-10 col-lg-8 shadow login-box d-flex flex-wrap rounded-4 overflow-hidden">
            <div className="col-md-6 login-image d-none d-md-flex">
              <img src={Image} alt="Register Visual" className="img-fluid" />
            </div>

            <div className="col-12 col-md-6 p-4 login-form">
              <h2 className="mb-1">Create Account 👋</h2>
              <p className="sub-text mb-4">Register as a user to continue</p>

              <form onSubmit={handleSubmit}>
                <div className="form-group mb-3">
                  <label>Name</label>
                  <input name="name" value={formData.name} onChange={handleChange} type="text" className="form-control" required />
                </div>
                <div className="form-group mb-3">
                  <label>Email</label>
                  <input name="email" value={formData.email} onChange={handleChange} type="email" className="form-control" required />
                </div>
                <div className="form-group mb-3">
                  <label>Password</label>
                  <input name="password" value={formData.password} onChange={handleChange} type="password" className="form-control" required />
                </div>

                <button type="submit" className="btn btn-pink w-100">Register</button>
              </form>

              <div className="text-center mt-3">
                Already have an account? <Link to="/login/user">Login</Link>
              </div>
              <div className="text-center mt-3">
                <Link to="/" className="btn btn-outline-secondary btn-sm">← Back to Home</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
