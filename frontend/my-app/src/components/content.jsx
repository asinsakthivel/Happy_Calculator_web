import React from "react";
import cal1 from "../photos/cal1.jpg"; 
import cal2 from "../photos/cal2.png";
import "./content.css";
import Page1 from "../components/content1";
import About from "../components/about";
import Footer from "../components/footer";
const Page = () => {
  return (
    <>
    <div className=" symbolab-section">
  <div className="row align-items-center">
    <div className="col-md-6 text-center ">
  <div className="text-side">
    <h2 className="mb-3">Smart Calculator Tool</h2>
    <p className="mb-4">Instantly solve and visualize any equation with our powerful tools.</p>
    <button className="btn install-btn">
      <i className="bi bi-chrome me-2"></i>Start Here
    </button>
  </div>
  </div>
  

        {/* Image Content */}
        <div className="col-md-6 text-center">
          <div className="position-relative d-inline-block image-wrapper">
            <img src={cal1} alt="Main Preview" className="img-fluid base-img rounded shadow" />
            <img src={cal2} alt="Floating Preview" className="floating-img position-absolute" />
          </div>
        </div>
      </div>
    </div>
    <Page1 />
    <About />
    </>
  );
};

export default Page;
