import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import React, { useState, useRef, useEffect } from "react";

function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const popupRef = useRef(null);

  // ✅ Form state + response + loading
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [projectType, setProjectType] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [responseMsg, setResponseMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          country,
          projectType,
          contactMethod,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setResponseMsg(data.message);
        // ✅ Reset form after success
        setFullName("");
        setEmail("");
        setPhone("");
        setCountry("");
        setProjectType("");
        setContactMethod("");
        setShowForm(false); // Close popup after submit
      } else {
        setResponseMsg("Failed to send message.");
      }
    } catch (err) {
      setResponseMsg("Something went wrong!");
    }

    setLoading(false);
  };

  // ✅ Outside click detect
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
            <img src="/images/Logo.png" />
          </div>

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
                <Link to="/Blog">Blog</Link>
              </li>
              <li>
                <Link to="/Contact">Contact</Link>
              </li>
            </div>
          </div>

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

          <div className="contact-page">
            <div className="contact-page-inner">
              <div className="contact-button-container">
                <button
                  onClick={() => setShowForm(true)}
                  className="open-form-button"
                >
                  Contact Us <FaArrowRightLong />
                </button>

                {showForm && (
                  <div className="popup-overlay">
                    <div className="popup-form" ref={popupRef}>
                      <div className="popup-form-1">
                        <h3>Your journey to Global Education Starts Here.</h3>
                        <p>
                          Just complete the form—our team will help make it
                          real.
                        </p>
                      </div>

                      <form onSubmit={handleSubmit}>
                        <div className="placeholder-1">
                          <input
                            type="text"
                            placeholder="Full Name"
                            required
                            className="form-input"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                          />
                          <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>

                        <div className="placeholder-1">
                          <input
                            type="tel"
                            placeholder="Phone Number"
                            required
                            className="form-input"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                          <select
                            required
                            className="form-input"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                          >
                            <option value="">Select Country of Interest</option>
                            <option value="India">India</option>
                            <option value="USA">USA</option>
                            <option value="UK">UK</option>
                            <option value="Australia">Australia</option>
                            <option value="Canada">Canada</option>
                          </select>
                        </div>

                        <div className="placeholder-1">
                          <select
                            required
                            className="form-input"
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                          >
                            <option value="">Type of Project</option>
                            <option value="Website">Website</option>
                            <option value="Mobile App">Mobile App</option>
                            <option value="E-commerce">E-commerce</option>
                            <option value="Portfolio">Portfolio</option>
                            <option value="Other">Other</option>
                          </select>

                          <select
                            required
                            className="form-input"
                            value={contactMethod}
                            onChange={(e) => setContactMethod(e.target.value)}
                          >
                            <option value="">Preferred Contact Method</option>
                            <option value="Email">Email</option>
                            <option value="Phone">Phone</option>
                            <option value="WhatsApp">WhatsApp</option>
                            <option value="Telegram">Telegram</option>
                            <option value="Zoom">Zoom</option>
                          </select>
                        </div>

                        {/* ✅ Submit button with loading */}
                        <button
                          type="submit"
                          className="submit-button"
                          disabled={loading}
                        >
                          {loading
                            ? "Sending..."
                            : "Get my free consultation "}
                          <FaArrowRightLong />
                        </button>

                        {/* ✅ Response message */}
                        {responseMsg && <p>{responseMsg}</p>}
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

export default Navbar;
