import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function chooseyourdestionation() {
  const settings = {
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 2000,
    arrows: false,
    responsive: [
       {
        breakpoint: 900,
        settings: { slidesToShow: 1 },
      },
     
    ],
  };

  return (
    <div className="chooseyourdestionation" >
      <div className="container">
        <div className="Lets-Begin">
          <h2>Choose Your Destination and Let’s Begin!</h2>
          <p>
            Select your destination below to access everything you need for a
            successful experience abroad—with<br /> full support from a team
            that truly cares.
          </p>
        </div>

        {/* Image Slider Start */}
        <Slider {...settings}>
          <div className="work">
            <div className="and">
              <img src="/images/image 9.png" alt="" />
            </div>
            <div className="ful">
              <img src="/images/Group 111.png" alt="" />
              <h5>Study and Work</h5>
            </div>
          </div>

          <div className="work">
            <div className="and-1">
              <img src="/images/business-man.png" alt="" />
            </div>
            <div className="ful-1">
              <img src="/images/Group 118.png" alt="" />
              <h5>Study and Work</h5>
            </div>
          </div>

          <div className="work">
            <div className="and-2">
              <img src="/images/two.png" alt="" />
            </div>
            <div className="ful-2">
              <img src="/images/Group 111.png" alt="" />
              <h5>High School in New Zealand</h5>
            </div>
          </div>
        </Slider>
        {/* Image Slider End */}
      </div>
    </div>
  );
}

export default chooseyourdestionation;
