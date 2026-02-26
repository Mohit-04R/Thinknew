import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

function Onlinecoaching() {
  return (
    <div className="container">
      <div className="student">
      <div className="online">
        <h6>Echooling available courses</h6>
        <h2>
          Online Coaching Lessons For
          <br />
          Remote Learning
        </h2>
      </div>
      </div>
      <div className="coaching">
        <div className="coaching-1">
          <div className="coa">
            <img src="./images/download.png"></img>
          </div>
          <div className="coa-1">
            <h4>Accredited Campus</h4>
            <p>
              Nulla porttitor accumsan tincidunt. vamus
              <br />
              magna justo, lacinia eget consectetur sed,
              <br />
              convallis at tellus.
            </p>
          </div>
          <div className="coa-2">
            <a href="#">
              {" "}
              Learn More
              <FaArrowRightLong />{" "}
            </a>
          </div>
        </div>
        {/* 2nd */}
        <div className="coaching-1">
          <div className="coa">
            <img src="./images/download (1).png"></img>
          </div>
          <div className="coa-1">
            <h4>Best Quality Graduate</h4>
            <p>
              Nulla porttitor accumsan tincidunt. vamus
              <br />
              magna justo, lacinia eget consectetur sed,
              <br />
              convallis at tellus.
            </p>
          </div>
          <div className="coa-2">
            <a href="#">
              {" "}
              Learn More
              <FaArrowRightLong />{" "}
            </a>
          </div>
        </div>
        {/* 3rd */}
        <div className="coaching-1">
          <div className="coa">
            <img src="./images/download (2).png"></img>
          </div>
          <div className="coa-1">
            <h4>Inspiring Student Life</h4>
            <p>
              Nulla porttitor accumsan tincidunt. vamus
              <br />
              magna justo, lacinia eget consectetur sed,
              <br />
              convallis at tellus.
            </p>
          </div>
          <div className="coa-2">
            <a href="#">
              {" "}
              Learn More
              <FaArrowRightLong />{" "}
            </a>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default Onlinecoaching;
