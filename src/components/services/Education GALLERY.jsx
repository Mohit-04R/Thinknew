import React from "react";
import { IoBook, IoSearch } from "react-icons/io5";

function Educationgallery(){
    return(
        <div className="Our-11">
            <div className="container">
                <div className="gallery-1">
                    <h2>Our Education GALLERY</h2>
                </div>
                <div className="galler-2">
                    <IoBook />
                </div>
                <div className="galle-1">
                    Change higher education financing your future, you can rely on the our team to deliver a personal<br/>
                     environment tailored specifically for you
                </div>

                {/* 2nd */}

                <div className="gelle-1">
                    <div className="galle-2">
                        <img src="./images/1.1.webp" alt="gallery-img"></img>
                         <div className="overlay">
                        <IoSearch />
                        </div>
                    </div>
                    <div className="galle-2">
                        <img src="./images/2.1.webp" alt="gallery-img"></img>
                          <div className="overlay">
                        <IoSearch />
                        </div>
                    </div>
                    <div className="galle-2">
                        <img src="./images/3.1.webp" alt="gallery-img"></img>
                         <div className="overlay">
                        <IoSearch />
                        </div>
                    </div>
                    <div className="galle-2">
                        <img src="./images/4.1.webp" alt="gallery-img"></img>
                          <div className="overlay">
                        <IoSearch />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default Educationgallery;