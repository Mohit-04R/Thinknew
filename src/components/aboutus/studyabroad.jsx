import React, { useState } from "react";

function Studyabroad() {
  return (
    <div className="youk">
    <div className="container">
      <div className="around">
        <h2>We're Proud to Be Different</h2>
      </div>
      <div className="proud">
        <div className="satisfa">
          <div className="based">
            <img src="./images/katie Frye.jpeg"></img>
            <div className="summer">
                <h4>Semester Study Abroad</h4>
                <p>Our semester programs run during<br/> the fall and spring, and satisfy a<br/> variety of academic needs.</p>
            </div>
          </div>
          {/*  */}
          <div className="based">
            <img src="./images/Young 2.jpeg"></img>
            <div className="summer">
                <h4>
              Summer Study Abroad
              </h4>
                <p>Summer programs are a perfect way <br/>to earn credit outside of the typical<br/> semester-based academic calendar.</p>
            </div>
          </div>
        </div>
        {/* 2nd */}
          <div className="satisfa">
          <div className="based">
            <img src="./images/sydney.jpeg"></img>
            <div className="summer">
                <h4>
              Community-Based Learning
              </h4>
                <p>By giving back to the local<br/> community while abroad, you allow<br/> your passions to turn into practice.</p>
            </div>
          </div>
          {/*  */}
          <div className="based">
            <img src="./images/jocelyn.jpeg"></img>
            <div className="summer">
                <h4>
              Summer Internships
              </h4>
                <p>Spend your summer abroad, and fill<br/> your resume with international<br/> experience at the same time. </p>
            </div>
          </div>
        </div>
        {/* 3rd */}
          <div className="satisfa">
          <div className="based">
            <img src="./images/Archaeology.jpg"></img>
            <div className="summer">
                <h4>
              Semester Internships
              </h4>
                <p>Gain professional experience with a<br/> full-time semester internship in a<br/> field that suits your goals. </p>
            </div>
          </div>
          {/*  */}
          <div className="based">
            <img src="./images/Rabat.jpg"></img>
            <div className="summer">
                <h4>
              Remote Internships
              </h4>
                <p>Intern around the world, and build<br/> international professional skills all<br/> from the comfort of your home.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Studyabroad;
