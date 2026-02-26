import React from "react";
import Css from './assets/css/style.css';
import Marquee from "react-fast-marquee";



function Topvar(){
   return(
   <>
         <div className="topvar">
          <Marquee>
      {[1, 2, 3, 4].map((item, index) => (
        <div className="image-1" key={index}>
          <div className="images-2">
            <img src="/images/Vector.png" alt="Icon" />
          </div>
          <div className="images-2">
            <p>Viagem personalizável de acordo com seus desejos</p>
          </div>
        </div>
      ))}
      </Marquee>
    </div>
    </>
    
   )
}



export default Topvar;