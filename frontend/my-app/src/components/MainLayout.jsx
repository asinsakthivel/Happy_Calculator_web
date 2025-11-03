import React from "react";
import Header from "../components/header";
import Header1 from "../components/header1";
import Footer from "../components/footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Header />
      <Header1 />
      <div className="main-content">{children}</div>
      <Footer />
    </>
  );
};

export default MainLayout;
