import React from "react";
import Experience from "../experience/Experience";
import headimg from "../../images/headimage1.png";
import cv from "../../../src/assets/aziz_ur_rehman.pdf";

const Headtext = () => {
  return (
    <>
      <section>
        <div className="container px-3 px-sm-4 px-lg-5">
          <div className="row align-items-center">
            {/* Text Section */}
            <div className="col-lg-7 col-md-12 mb-4 mb-lg-0">
              <div
                className="text-white head-height"
                data-aos="zoom-in"
                data-aos-duration="1500"
              >
                <p className="fs-6 fs-sm-5 fs-md-5">
                  Hi! 👋 My name is Aziz ur Rehman
                </p>
                <h1 className="head-title display-4 display-sm-3 display-md-2 display-lg-2">
                  Full-Stack <span className="wordpress-color">Developer</span>
                </h1>
                <div className="mt-3 mt-md-4">
                  <a
                    target="blank"
                    href={cv}
                    className="btn  head-btn px-4 py-2 px-md-5 py-md-3"
                  >
                    Resume
                  </a>
                </div>
              </div>
            </div>

            {/* Image Section */}
            <div className="col-lg-5 col-md-12 text-center">
              <div
                data-aos="zoom-in"
                data-aos-duration="1500"
                className="d-flex justify-content-center"
              >
                <img
                  className=" rounded-circle" // Ensures the image is responsive and circular
                  src={headimg}
                  alt="About me"
                  style={{
                    height: "300px",
                    width: "300px",
                    objectFit: "cover",
                  }} // Added object-fit for perfect circle
                />
              </div>
            </div>
          </div>

          {/* Experience Component */}
          <div className="mt-4 mt-md-5">
            <Experience />
          </div>
        </div>
      </section>
    </>
  );
};

export default Headtext;
