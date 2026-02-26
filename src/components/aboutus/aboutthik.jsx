
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

import React, { useState, useRef, useEffect } from "react";

function  Aboutthink() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const popupRef = useRef(null); // form ke box ko detect karne ke liye

  // Form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
    setShowForm(false);
  };

  // Outside click detect
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setShowForm(false);
      }
    };

    if (showForm) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showForm]);
  return (
    <div className="novle">
      <div className="container">
        <div className="navbar">
          <div className="logo-1">
            <img src="/images/Logo.png"></img>
          </div>
          {/* 2nd row */}
          <div className="navu">
            <div className="navu-1">
              <li>
                <Link to="/">Destionation</Link>
              </li>
              <li>
                <Link to="/Aboutus">Aboutus</Link>
              </li>
              <li>
                <Link to="/Services">Services</Link>
              </li>
              <li>
                {" "}
                <Link to="/Blog">Blog</Link>
              </li>
              <li>
                <Link to="/Contact">Contact</Link>
              </li>
            </div>
          </div>
          {/* 3rd row */}
          <div className="search-bar">
            <div className="search-bar-1">
              <FaSearch />
              <input
                type="text"
                placeholder="Search for the trip and destinations"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          {/* contact page */}

          <div className="contact-page">
            <div className="contact-page-inner">
              <div className="contact-button-container">
                {/* Open Form Button */}
                <button
                  onClick={() => setShowForm(true)}
                  className="open-form-button"
                >
                  Contact Us <FaArrowRightLong />
                </button>

                {/* Popup Form */}
                {showForm && (
                  <div className="popup-overlay">
                    <div className="popup-form" ref={popupRef}>
                        <div className="popup-form-1">
                      <h3>Your journey to Global Education Starts Here.</h3>
                      <p>
                        Just complete the form—our team will help make it real.
                      </p>
                      </div>
                      <form onSubmit={handleSubmit}>
                        <div className="placeholder-1">
                          <input
                            type="name"
                            placeholder="Full Name"
                            required
                            className="form-input"
                          />
                          <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="form-input"
                          />
                        </div>

                        <div className="placeholder-1">
                          <input
                            type="Phone"
                            placeholder="Phone Number"
                            required
                            className="form-input"
                          />
                          <select required className="form-input">
                            <option value="">Select Country of Interest</option>
                            <option value="India">India</option>
                            <option value="USA">USA</option>
                            <option value="UK">UK</option>
                            <option value="Australia">Australia</option>
                            <option value="Canada">Canada</option>
                            {/* aur countries bhi add kar sakte ho */}
                          </select>
                        </div>

                       
                          <div className="placeholder-1">
                            {/* Type of Project Dropdown */}
                            <select required className="form-input">
                              <option value="">Type of Project</option>
                              <option value="Website">Website</option>
                              <option value="Mobile App">Mobile App</option>
                              <option value="E-commerce">E-commerce</option>
                              <option value="Portfolio">Portfolio</option>
                              <option value="Other">Other</option>
                            </select>

                            {/* Contact Method Dropdown */}
                            <select required className="form-input">
                              <option value="">Preferred Contact Method</option>
                              <option value="Email">Email</option>
                              <option value="Phone">Phone</option>
                              <option value="WhatsApp">WhatsApp</option>
                              <option value="Telegram">Telegram</option>
                              <option value="Zoom">Zoom</option>
                            </select>
                          </div>
    
                        <button type="submit" className="submit-button">
                          Get my free consultation  <FaArrowRightLong />
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



export default Aboutthink;