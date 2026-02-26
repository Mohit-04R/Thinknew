import { useeffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa6";

function ourservices() {

  return (
    <div className="bg-image-4">
      <div className="container">
        <div className="main-class">
          <div className="services">
            <div className="our">
              <h3>Our Services</h3>
              <p>
                We provide expert, customized solutions to help you grow,
                streamline operations, and achieve lasting success.
              </p>
            </div>
            {/* 2nd */}

            <div className="explore">
              <h6>
                Explore Our Services
                <FaArrowRight />
              </h6>
            </div>
          </div>
          {/* 2nd section */}

          <div className="images-main-class">
            <div className="basic">
              <div className="educational">
                <img src="/images/image.png"></img>
              </div>
              <div className="fot">
                <h6>Consultancy Educational</h6>
                <p>
                  Whether your English level is basic, intermediate
                  <br /> or advanced, Think New will..{" "}
                </p>
              </div>
              <div className="get-started">
                <h6>
                  Get Started <FaArrowRight />
                </h6>
              </div>
            </div>

            {/* 2nd */}
            <div className="basic">
              <div className="educational">
                <img src="/images/image (1).png"></img>
              </div>
              <div className="fot">
                <h6>Accommodation</h6>
                <p>
                  We will guide you at all times in choosing the
                  <br /> accommodation that best suits your..{" "}
                </p>
              </div>
              <div className="get-started">
                <h6>
                  Get Started <FaArrowRight />
                </h6>
              </div>
            </div>

            {/* 3rd */}
            <div className="basic">
              <div className="educational">
                <img src="/images/image (2).png"></img>
              </div>
              <div className="fot">
                <h6>Safe Travel Health</h6>
                <p>
                  Travel Insurance is a product designed to offer 
                  <br />
                  financial protection for people taking..{" "}
                </p>
              </div>
              <div className="get-started">
                <h6>
                  Get Started <FaArrowRight />
                </h6>
              </div>
            </div>
          </div>

          {/* main div */}
        </div>
      </div>
    </div>
  );
}

export default ourservices;
