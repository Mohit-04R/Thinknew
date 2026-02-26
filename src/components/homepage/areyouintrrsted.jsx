import React from "react";
import { FaArrowRight } from "react-icons/fa6";

function areyouintersted(){
    return(
        <div className="areyou">
            <div className="container">
                <div className="question">
                    <div className="have">
                        <h2>You are interested or you<br/> have questions?</h2>
                        <p>We work in accordance with all the quality standards set by the New Zealand government, ensuring that<br/>
                         Think New is a safe , reliable and professional<br/> 
                         agency , both in customer service and in professional relationships with our various partner educational institutions.</p>
                    </div>
                    {/* 2nd */}
                    <div className="both">
                        <img src="/images/image (3).png"></img>
                    </div>
                </div>
                {/* button */}
                <div className="hdds">
                    <a href="#">Contact Us<FaArrowRight /></a>
                </div>
            </div>
        </div>
    )

}

export default areyouintersted;