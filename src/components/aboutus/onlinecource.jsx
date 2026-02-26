import React, { useState, useEffect } from "react";
import { FaArrowRightLong } from "react-icons/fa6";

function Onlinecource() {
  return (
    <div className="onlines">
      <div className="container">
        <div className="dive">
            <div className="dive-1">
                <h6>Free Online Course</h6>
                <h2>Ready to dive in? Start your free<br/> Course today.</h2>
            </div>
            <div className="butttton">
                <a href="#">Go To FAQ<FaArrowRightLong /></a>
            </div>
        </div>
      </div>
    </div>
  );
}

export default Onlinecource;
