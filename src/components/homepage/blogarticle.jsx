import React from "react";
import { FaArrowRight } from "react-icons/fa6";

function blogarticle(){
    return(
       <div className="blogarticle">
        <div className="container">
            <div className="Articles">
                <div className="explore-1">
                    <h2>Blog Articles</h2>
                </div>
                <div className="ideas">
                    <p>Explore insightful blog articles packed with expert tips, trends, and ideas to<br/>
                     inspire, educate, and elevate your knowledge in every field.</p>
                </div>
            </div>
            {/* 2nd */}
            <div className="skills">
                <div className="Globally">
                    <div className="Need">
                      <img src="/images/Mask group (4).png"></img>
                    </div>
                     {/*  */}
                    <div className="evolve">
                        <div className="students">
                            <p>Writer name</p>
                            <p>23 April 2025</p>
                        </div>
                       
                        <div className="prepare">
                            <h5>Top 7 Skills Students Need in 2025<br/> to Succeed Globally</h5>
                            <p>As the world rapidly changes, education<br/> must evolve to prepare students for a..</p>
                        </div>

                        <div className="hh">
                            <a href="#">Read More</a>
                        </div>
                    </div>
                </div>
                {/* 2nd row */}
                <div className="Globally">
                    <div className="Need">
                      <img src="/images/Mask group (5).png"></img>
                    </div>
                     {/*  */}
                    <div className="evolve">
                        <div className="students">
                            <p>Writer name</p>
                            <p>23 April 2025</p>
                        </div>
                       
                        <div className="prepare">
                            <h5>Why Study Abroad is still worth it<br/> in 2025 – Even after AI Disruption</h5>
                            <p>The world of education is transforming<br/> rapidly, especially with the rise of artificial..</p>
                        </div>

                        <div className="hh">
                            <a href="#">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* 2nd section */}

             <div className="skills-1">
                <div className="Globally-1">
                    <div className="Need-1">
                      <img src="/images/Mask group (6).png"></img>
                    </div>
                     {/*  */}
                    <div className="evolve">
                        <div className="students">
                            <p>Writer name</p>
                            <p>23 April 2025</p>
                        </div>
                       
                        <div className="prepare">
                            <h5>Online Learning vs. Traditional<br/> Classroom in 2025: What Works Be..</h5>
                            <p>Education has seen dramatic changes in<br/> recent years, especially with the rise of..</p>
                        </div>

                        <div className="hh">
                            <a href="#">Read More</a>
                        </div>
                    </div>
                </div>
                {/* 2nd row */}
                <div className="Globally-2">
                    <div className="Need-1">
                      <img src="/images/Mask group (7).png"></img>
                    </div>
                     {/*  */}
                    <div className="evolve">
                        <div className="students">
                            <p>Writer name</p>
                            <p>23 April 2025</p>
                        </div>
                       
                        <div className="prepare">
                            <h5>How AI Is Revolutionizing Education<br/> in Brazil – Opportunities and Challen..</h5>
                            <p>Artificial Intelligence (AI)<br/> is transforming education worldwideout..</p>
                        </div>

                        <div className="hh">
                            <a href="#">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="jj">
                <a href="#">More About Us<FaArrowRight/></a>
            </div>
        </div>
       </div>
    );

}

export default blogarticle;