import React from "react";
import aboutimg from "../../images/azizpic1.png";
const About = () => {
  return (
    <section className="about py-4 py-md-5 mb-5" id="about">
      <div className="container ">
        <div className="row align-items-center">
          {/* Image Section */}
          <div
            className="col-lg-6 col-md-12 mb-4 mb-lg-0 d-flex justify-content-center order-1 order-lg-1"
            data-aos="zoom-in"
            data-aos-duration="1500"
          >
            <div
              // data-aos="fade-right"
              // data-aos-duration="1000"
              className=""
            >
              <img
                className="img-fluid rounded-circle"
                src={aboutimg}
                alt="About me"
                style={{
                  height: "min(450px, 75vw)",
                  width: "min(450px, 75vw)",
                  maxHeight: "450px",
                  maxWidth: "450px",
                  minHeight: "280px",
                  minWidth: "280px",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>

          {/* Text Section */}
          <div
            className="col-lg-6 col-md-12 text-white d-flex flex-column justify-content-center order-2 order-lg-2 p-3"
            data-aos="zoom-in"
            data-aos-duration="1500"
          >
            <div className="about-text">
              <h6 className="text-white-50 fs-6 fs-sm-5">About Me</h6>
              <h2 className="about-heading fs-4 fs-sm-3 fs-md-2 fs-lg-1 lh-base">
                A passionate{" "}
                <span className="wordpress-color">web developer</span>
                <br className="d-none d-md-block" />
                <span className="d-md-none"> </span>turning{" "}
                <span className="wordpress-color">ideas</span> into visually
                <br className="d-none d-md-block" />
                <span className="d-md-none"> </span>stunning, user-friendly
                websites.
              </h2>
              <p className="text-white-50 mt-3 mt-md-4 fs-6 fs-sm-5 lh-base">
                I am a skilled MERN stack developer specializing in creating
                responsive and user-friendly websites. Using MongoDB,
                Express.js, React.js, and Node.js, I build dynamic applications
                tailored to client needs. I also integrate modern design tools
                like Tailwind CSS, Bootstrap, and traditional
                HTML/CSS/JavaScript to ensure a smooth and visually appealing
                user experience.
              </p>
            </div>
            <div className="row mt-3 mt-md-4">
              <div className="col-12 col-sm-6 col-md-12 col-lg-6 mb-3">
                <h6 className="fs-6 fs-sm-5 fs-md-5 mb-2">
                  <i className="ri-arrow-right-line wordpress-color fs-6 fs-sm-5 me-1"></i>
                  HTML <span className="wordpress-color"> /</span> CSS{" "}
                  <span className="wordpress-color"> /</span> Bootstrap
                </h6>
                <h6 className="fs-6 fs-sm-5 fs-md-5 mb-2">
                  <i className="ri-arrow-right-line wordpress-color fs-6 fs-sm-5 me-1"></i>
                  Node <span className="wordpress-color"> /</span> Express
                </h6>
              </div>
              <div className="col-12 col-sm-6 col-md-12 col-lg-6">
                <h6 className="fs-6 fs-sm-5 fs-md-5 mb-2">
                  <i className="ri-arrow-right-line wordpress-color fs-6 fs-sm-5 me-1"></i>
                  Tailwind <span className="wordpress-color"> /</span> React.js
                </h6>
                <h6 className="fs-6 fs-sm-5 fs-md-5 mb-2">
                  <i className="ri-arrow-right-line wordpress-color fs-6 fs-sm-5 me-1"></i>
                  MongoDB
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
