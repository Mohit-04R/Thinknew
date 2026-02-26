import React from "react";
import { FaFacebook, FaTiktok } from "react-icons/fa";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FiInstagram } from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { FaYoutube } from "react-icons/fa6";
import { IoLogoPinterest } from "react-icons/io";
import { FaArrowRight } from "react-icons/fa6";

function footer() {
  return (
    <div className="footer">
      
      
        <div className="kkka">
      <div className="container">
        <div className="lop">
            <div className="fhierfefekj">
        <div className="jjjjj">
          <img src="/images/Logo (1).png"></img>
        </div>
        <div className="hfhdf">
          <div className="gggggg">
            <p>
              Empowering Your Global Journey with Expert Guidance in Education,
              Immigration, and Professional
              <br /> Development Worldwide.
            </p>
          </div>
          <div className="aaaa">
            <FaFacebook />
            <AiFillTwitterCircle />
            <FaTiktok />
            <FiInstagram />
            <BsWhatsapp />
            <FaYoutube />
            <IoLogoPinterest />
          </div>
        </div>
        </div>
        {/* 2nd section */}
        <div className="subs">
          <div className="hfdfd">
            <div className="jfijdi">
              <h4>Subscribe</h4>
            </div>
            {/* form section */}
            <div className="www">
              <div className="ii">
                <input type="text" placeholder="First Name"></input>
                <input type="text" placeholder="Last Name"></input>
              </div>
              <div className="yyt">
                <input
                  type="email"
                  placeholder="Enter Your email address"
                ></input>
              </div>
              <div className="mmo">
                <input type="text" placeholder="Interest"></input>
              </div>
            </div>
            {/* check box */}
            <div className="qqq">
              <label class="circle-checkbox">
                <input type="checkbox"></input>
                 <span class="checkmark"></span>
                </label>
              <p>
                I agree to Think New <a href="#">Privacy Policy</a> and
                <a href="#">Terms and Conditions.</a>{" "}
              </p>
            </div>
            {/* button */}
            <div className="lll">
              <a href="#">
                Subscribe
                <FaArrowRight />
              </a>
            </div>
          </div>
          {/* flex 2nd row */}
          <div className="bb-k">
            <div className="asdr">
              <div className="bb-k-vines">
                <h4>Explore Link</h4>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
            </div>
            {/* services */}

            <div className="asdr">
              <div className="bb-k-vines">
                <h4>Explore Link</h4>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
            </div>
            {/* Our Branches */}
             <div className="asdr">
              <div className="bb-k-vines">
                <h4>Explore Link</h4>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
              <div className="hjkl">
                <img src="images/Vector (4).png"></img>
                <a href="#">Link Here 1</a>
              </div>
            </div>
            {/* main dives */}
          </div>
        </div>
      </div>
      </div>
      </div>
    </div>
    
  );
}

export default footer;
