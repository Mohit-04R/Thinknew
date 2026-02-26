import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { LuMessageCircleMore } from "react-icons/lu";

function Imsplatforms() {
  return (
    <div className="ims">
      <div className="container">
        <div className="platforms">
          <div className="js">
            <div className="teaching">
              <img src="./images/ab.png"></img>
            </div>
            <div className="teaching-1">
              <img src="./images/badge.png"></img>
            </div>
          </div>
          {/* 2nd */}
          <div className="farmish">
            <div className="jatt">
              <h2>
                Welcome to
                <br />
                Echooling LMS Platform
              </h2>
              <p>
                Education is both the act of teaching knowledge to others and
                <br />
                the act of receiving knowledge from someone else.
              </p>
            </div>
            <div className="hasdi">
              <h5>
                Have questions?<a href="#">Get Free Guide</a>{" "}
              </h5>
            </div>
            {/*  */}
            <div className="kasam">
              <p>
                Education also refers to the knowledge received through
                schooling instruction
                <br />
                and to the institution of teaching as a whole. The main purpose
                of education
                <br />
                is the integral development of a person.
              </p>
            </div>
            <div className="miljave">
            <div className="butttttons">
                <a href="#">Read More<FaArrowRightLong/></a>
            </div>
            <div className="adiye">
                <div className="deva">
                     <LuMessageCircleMore/>
                </div>
                <div className="support">
                    <em>Get Support</em><br/>
                    <a href="#">support@react.com</a>
                </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>

   
    
  );
}

export default Imsplatforms;
