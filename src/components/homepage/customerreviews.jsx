// CustomerReviews.jsx
import React from "react";
import Slider from "react-slick";
import { LiaStarSolid } from "react-icons/lia";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowRight } from "react-icons/fa6";


const testimonials = [
  {
    name: "Maycon Nascimento",
    image: "/images/Mask group (1).png",
    review: "I highly recommend them for their attention and dedication regarding my visa that came out this week and had already been refused, but it was through another agency, my case was even more",
    rating: 5,
  },
  {
    name: "Luciana Gomes",
    image: "/images/Mask group (2).png",
    review: `An excellent company in conducting the family exchange process with differentiated services and a lot of support in conducting the visa application process.`,
    rating: 5,
  },
  {
    name: "Carlos Eduardo",
    image: "/images/Mask group (3).png",
    review: "I would like to talk a little about my experience with Dara, I got a student visa to study for 16 weeks at a school with an excellent location, Thanks to her patience and commitment, we talked every day",
    rating: 5,
  },
  // Add more objects if needed
];

function CustomerReviews() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="testimonial-container">
      <div className="testimonial-header">
        <h2>Customer Testimonials</h2>
        <p>
          Think New has been operating in the international education market for
          over 20 years, bringing incredible experiences to its customers.
        </p>
      </div>

      <div className="testimonial-slider">
        <Slider {...settings}>
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <p className="testimonial-text">"{item.review}"</p>
              <div className="testimonial-footer">
                <img src={item.image} alt={item.name} />
                <div>
                  <h5>{item.name}</h5>
                  <div className="stars">
                    {[...Array(item.rating)].map((_, i) => (
                      <LiaStarSolid key={i} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="view-all">
        <a href="#">View All Reviews<FaArrowRight/></a>
      </div>
    </div>
  );
}

export default CustomerReviews;
