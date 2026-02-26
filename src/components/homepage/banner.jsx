import React from "react";
import { FaArrowRight } from "react-icons/fa6";

function Banner() {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h1>
          Think New. <span>Unlock a World</span>
          <br /> of Possibilities
        </h1>
        <p>
          Discover personalized guidance for your international education
          journey.
        </p>
        <button className="hero-btn">
          Start Your Journey <FaArrowRight style={{ marginLeft: "8px" }} />
        </button>
      </div>
    </div>
  );
}

export default Banner;
