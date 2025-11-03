import React from "react";
import { Link } from "react-router-dom"; 
import gross from "../photos/gross.jpg";
import logo from "../photos/logo.jpg";
import money from "../photos/money.jpg";
import percent from "../photos/percent.png";
import tag from "../photos/tag.jpg";
import "./content1.css";

const products = [
  {
    id: 1,
    img: logo,
    heading: "Daily Math",
    detail: "Easily solve common math problems.\nPerfect for students and quick tasks.",
    link: "/links/calculator"
  },
  {
    id: 2,
    img: gross,
    heading: "Grocery Calculation Tool",
    detail: "Calculate Receipt income, profit, or cost.\nIdeal for business and accounting use.",
    link: "/links/receipt"
  },
  {
    id: 3,
    img: tag,
    heading: "Discount Tag Calculator",
    detail: "Quickly find sale prices with discounts.\nGreat for shoppers and marketers.",
    link: "/links/tag"
  },
  {
    id: 4,
    img: percent,
    heading: "Percentage Calculator",
    detail: "Work out percentage values fast.\nUseful for exams, finance, and daily use.",
    link: "/links/percentage"
  },
  {
    id: 5,
    img: money,
    heading: "Money Conversion Tool",
    detail: "Convert between currencies or units.\nHelpful for travelers and budgeting.",
    link: "/links/currency"
  },
  {
    id: 6,
    img: logo,
    heading: "Daily Math",
    detail: "Easily solve common math problems.\nPerfect for students and quick tasks.",
    link: "/links/calculator"
  }
];

const Page1 = () => {
  return (
    <>
    <div className=" access-section py-5">
      <h2 className="text-center mb-4">Math Simpler</h2>
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 mb-4">
            <Link to={product.link} className="product-card d-block text-center p-3 h-100">
              <img src={product.img} alt={product.heading} className="img-fluid mb-3 rounded shadow-sm" />
              <h4 className="product-heading mb-2">{product.heading}</h4>
              <p className="product-detail text-muted">
                {product.detail.split('\n').map((line, idx) => (
                  <span key={idx}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>

    </>
  );
};

export default Page1;
