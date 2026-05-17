import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruckFast, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedinIn,
  faWhatsapp,} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

function Footer() {
  return (
    <footer
      className="text-white mt-5 p-5"
      style={{
        background: "linear-gradient(to right, #3a0ca3, #4361ee)",
      }}
    >
      <div className="row">

       
        <div className="col-md-4">
          <h5>
            <FontAwesomeIcon icon={faTruckFast} /> E Cart
          </h5>

          <p>
            Discover quality products and enjoy a seamless shopping experience
            with our modern e-commerce platform.
          </p>

          <p>Version 1.0.0</p>
        </div>

      
        <div className="col-md-2 d-flex flex-column">
          <h6>Links</h6>

          <Link to="/" className="text-light text-decoration-none">
            Home
          </Link>

          <Link to="/wishlist" className="text-light text-decoration-none">
            Wishlist
          </Link>

          <Link to="/cart" className="text-light text-decoration-none">
            Cart
          </Link>
        </div>

        
        <div className="col-md-3 d-flex flex-column">
          <h6>Guides</h6>

          <span>React</span>
          <span>React Bootstrap</span>
          <span>React Router</span>
        </div>

        <div className="col-md-3">
          <h6>Contact Us</h6>

          {/* Email input */}
          <div className="d-flex mb-3">
            <input type="text" placeholder="Enter your email" className="form-control" />
            <button className="btn btn-light ms-2">
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </div>

          {/* Social Icons */}
          <div className="d-flex gap-3">
            <FontAwesomeIcon icon={faFacebookF} />
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faLinkedinIn} />
            <FontAwesomeIcon icon={faWhatsapp} />
            <FontAwesomeIcon icon={faEnvelope} />
           
          </div>
        </div>

      </div>

      
      <p className="text-center mt-4 mb-0">
        © 2026 E Cart. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;