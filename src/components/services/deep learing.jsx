import React from "react";
import { GiNotebook } from "react-icons/gi";
import { IoBookSharp } from "react-icons/io5";
import { FaBook } from "react-icons/fa";

function Deeplearing() {
    return(
  <div className="deep">
    <div className="container">
      <div className="deep-1">
        <div className="dep-1">
          <div className="deep-2">
            <GiNotebook />
          </div>
          <div className="deep-3">
            <h4>Deep Learning</h4>
            <p>
              This award is designed to give you a<br /> taster of teaching and
              prepare you to
              <br /> teach and will introduce
            </p>
          </div>
        </div>
        {/* 2nd */}
        <div className="dep-1">
          <div className="deep-2">
            <IoBookSharp />
          </div>
          <div className="deep-3">
            <h4>Learning Courses</h4>
            <p>
             The new federal education law <br/>provides great opportunities for states<br/> to exercise
            </p>
          </div>
        </div>
        {/* 3rd */}
        <div className="dep-1">
          <div className="deep-2">
           <FaBook />
          </div>
          <div className="deep-3">
            <h4>Study Coaching</h4>
            <p>
             Natural disasters such as wildfires and<br/> floods, along with other types of<br/> emergency situations 
            </p>
          </div>
        </div>
        {/* main div */}
      </div>
    </div>
  </div>
    );
}

export default Deeplearing;
