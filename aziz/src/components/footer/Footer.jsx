import React from "react";

const Footer = () => {
  return (
    <section>
      <div className="container">
        <div className="row align-items-baseline mob-footer-text">
          <div className="col-md-6">
            <div
              className="text-white d-flex gap-4 mob-contect-cen"
              data-aos="zoom-in"
              data-aos-duration="1500"
            >
              <p>
                {" "}
                <span className="wordpress-color fs-5">
                  <i class="ri-phone-fill "></i>{" "}
                </span>{" "}
                +92 307 4826305
              </p>
              <p>
                {" "}
                <span className="wordpress-color fs-5">
                  {" "}
                  <i class="ri-mail-fill"></i>{" "}
                </span>{" "}
                mraziz313@gmail.com
              </p>
            </div>
          </div>
          <div className="col-md-6 mob-social-icon ">
            <div
              className="social-icons d-flex gap-4  justify-content-end mob-contect-cen"
              data-aos="zoom-in"
              data-aos-duration="1500"
            >
              <a
                target="blank"
                href="https://www.linkedin.com/in/mr-aziz-b04948270?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              >
                <i className="ri-linkedin-fill ri-x"></i>{" "}
              </a>
              <a
                target="blank"
                href="#"
              >
                {" "}
                <i className="ri-facebook-fill ri-x"></i>{" "}
              </a>
              <a target="blank" href="#">
                <i className="ri-instagram-fill ri-x"></i>{" "}
              </a>
              <a target="blank" href="https://github.com/MrAziz313">
                <i className="ri-github-fill ri-x  fs-4"></i>{" "}
              </a>
            </div>
          </div>
        </div>
      </div>
      <hr className="border-white" />
      <div className="container">
        <div className="row text-center ">
          <p className="text-white">
            Copyright &copy; {new Date().getFullYear()}, All Rights Reserved ||{" "}
            <br />
            Developed by <span className="wordpress-color">Aziz ur Rehman</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Footer;
