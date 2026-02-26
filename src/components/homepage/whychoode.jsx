import react from "react";
import { FaArrowRight } from "react-icons/fa6";

function whychoose(){
    return(
      
        <div className="container">
             <div className="whychoose">
            <h2>Why Choose Think New?</h2>
            <p>At Think New, we specialize in guiding individuals through their journey to study, work, or live abroad.<br/>
             With over 20 years of hands-on experience, we offer expert support in:</p>
        </div>
        {/* 2nd */}
        <div className="advice">
            <div className="goals">
                <img src="/images/Vector (1).png"></img>
                <h4>Expert advice tailored<br/> to your goals</h4>
            </div>
             <div className="goals">
                <img src="/images/Group.png"></img>
                <h4>Support with courses,<br/> housing, and visa<br/> requirements</h4>
            </div>
             <div className="goals">
                <img src="/images/Group 78.png"></img>
                <h4>Step-by-step <br/>assistance, from start<br/> to arrival</h4>
            </div>
             <div className="goals">
                <img src="/images/Vector (2).png"></img>
                <h4>Reliable help<br/> throughout your<br/> stay</h4>
            </div>
             <div className="goals">
                <img src="/images/Vector (3).png"></img>
                <h4>Specialized focus on<br/> Australia and New<br/> Zealand</h4>
            </div>
        </div>
        {/* submit button */}

        <div className="call-now">
            <a href="#">Call Now<FaArrowRight/></a>
        </div>
       </div>
    );

}

export default whychoose;