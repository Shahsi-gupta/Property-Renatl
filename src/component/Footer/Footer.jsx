import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="footer-info">
      <div className="footer">
        <ul>
          <h3>Contacts Us</h3>
          <li>+911234567891</li>
          <li>skg@123gmail.com</li>
          <li>Address,city/india</li>
        </ul>

        <ul>
          <h3>Our Services</h3>
          <Link to={""}>
            <li>Home</li>
          </Link>

          <Link to={"/Listing"}>
            <li>Add Listing</li>
          </Link>
          <li>Rent</li>
        </ul>

        <ul>
          <h3>Quick Link</h3>
          <li>Knowledge</li>
          <li>FAQ</li>
          <li>Contact</li>
        </ul>

        <div className="footer-btn">
          <Link to={""}>
            <h2>Private Property Rental</h2>
          </Link>
          <Link to={"/Help"}>
            <button>Contact Us</button>
          </Link>
        </div>
      </div>
      <h4>Privacy Policy || Use of Terms</h4>
    </div>
  );
};

export default Footer;
