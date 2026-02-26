import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

function Leavecomment() {
  return (
    <div className="leave-1">
      <div className="container">
        <div className="leave-2">
          <h2>Leave a comments</h2>
        </div>
        <div className="leave-3">
          <div className="luv">
            <div className="varwww">
              <label htmlFor="your">Your Name*</label>
            </div>
            <div className="varwww-1">
              <input type="name" id="hwddwq" placeholder="Your Name"></input>
            </div>
               </div>
                <div className="luv">
            <div className="varwww">
              <label htmlFor="your">Your Email*</label>
            </div>
            <div className="varwww-1">
            <input type="name" id="hwddwq" placeholder="Your Email"></input>
            </div>
          </div>
          
        </div>
         <div className="varwww">
            <label htmlFor="your">Massage</label>
          </div>
        <div className="mesw-1">
          <input type="message" placeholder="Message"></input>
        </div>
        <div className="butttttttooooonssss-1">
          <a href="#">
            post comment
            <FaArrowRightLong />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Leavecomment;
