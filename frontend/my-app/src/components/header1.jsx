import { Link } from "react-router-dom";
import "./header1.css";

const Header1 = () => {
  return (
    <>
      <div className="header1">
        <div className="left-info">
          <span>📧 </span>
          <a href="mailto:Happycalculation@gmail.com">Happycalculation@gmail.com</a>
          <span className="separator">|</span>
          <span>📞 </span>
          <a href="tel:+1234567890">+91 600 587 870</a>
        </div>
        <div className="right-info">
           <Link to="/footer">Contact Us</Link>
        </div>
      </div>
    </>
  );
};

export default Header1;
