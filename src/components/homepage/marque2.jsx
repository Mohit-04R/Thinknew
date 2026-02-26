import React from "react"; 
import { TiStarburst } from "react-icons/ti";
import Marquee from "react-fast-marquee";

function Marque2() {
  const countries = [
    "New Zealand",
    "Brazil",
    "Australia",
    "New Zealand",
    "Brazil",
    "Australia",
    "New Zealand",
    "Brazil",
    "Australia",
     "New Zealand",
     "Brazil"
    
  ];
  

  return (

    <div className="marque2">
         <Marquee>
      <div className="icons-container">
        {countries.map((country, index) => (
          <div className="icons-88" key={index}>
            <h4>
              <TiStarburst /> {country}
            </h4>
          </div>
        ))}
      </div>
      </Marquee>
    </div>
  );
}

export default Marque2;
