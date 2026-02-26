
import { FaArrowRightLong } from "react-icons/fa6";
import React, { useEffect, useState } from "react";

function Questions() {
  return (
    <div className="ues">
      <div className="container">
        <div className="questions">
          <div className="question-1">
            <div className="uks-1">
              <div className="uwes-1">
                <img src="./images/download (3).png"></img>
              </div>
              <div className="add-1">
                <h3>Address</h3>
                <p>
                  1800 Abbot Kinney Blvd. Unit D<br />& E Venice
                </p>
              </div>
            </div>
            {/*  */}
            <div className="uks-1">
              <div className="uwes-1">
                <img src="./images/download (4).png"></img>
              </div>
              <div className="add-1">
                <h3>Contact</h3>
                <p>
                  Mobile: (+88) - 1990 - 6886
                  <br />
                  <a href="#">Mail: contact@echooling.com</a>
                </p>
              </div>
            </div>
            {/*  */}
            <div className="uks-1">
              <div className="uwes-1">
                <img src="./images/download (5).png"></img>
              </div>
              <div className="add-1">
                <h3>Hour of operation</h3>
                <p>
                  Monday - Friday: 09:00 - 20:00
                  <br />
                  Sunday & Junday: 10:30 - 22:00
                </p>
              </div>
            </div>
          </div>
          {/* 2nd */}
          <div className="frrl-1">
            <div className="frrl-1">
              <h2>
                Questions?
                <br />
                Feel free to contact uo.
              </h2>
            </div>
            <div className="uo-1">
              <input type="name" placeholder="Name"></input>
              <input type="email" placeholder="Email"></input>
            </div>
            <div className="uo-1">
              <input type="subject" placeholder="Subject"></input>
              <input type="phone" placeholder="Phone"></input>
            </div>
            <div className="mesw">
              <input type="message" placeholder="Message"></input>
            </div>
            <div className="butttttttooooonssss">
              <a href="#">
                Send Massages
                <FaArrowRightLong />
              </a>
            </div>
          </div>
          {/*  */}
        </div>
      </div>
    </div>
  );
}

export default Questions;
