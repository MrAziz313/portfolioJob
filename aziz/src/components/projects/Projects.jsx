import React from "react";
import clicksaleseller from "../../images/click-and-sale seller.png";
import Click_and_sale from "../../images/click-and-sale.png";
import clicksaledashboard from "../../images/click-and sale dashboard.png";

const Projects = () => {
  // Project data array
  const projectsData = [
    {
      id: 10,
      title: "Click and Sales Dashboard",
      technologies: "React",
      image: clicksaledashboard,
      link: "https://click-and-sale.codelab.pk/dashboard",
      alt: "Click and Sales Dashboard",
      hasSpecialBackground: true,
    },

    {
      id: 11,
      title: "click and sale seller dashboard",
      technologies: "React",
      image: clicksaleseller,
      link: "https://click-and-sale-seller.codelab.pk/dashboard",
      alt: "click and sale seller dashboard",
      hasSpecialBackground: true,
    },
    {
      id: 12,
      title: "Click and Sales Website",
      technologies: "React",
      image: Click_and_sale,
      link: "https://click-and-sales.codelab.pk/",
      alt: "Click and Sales Website",
      hasSpecialBackground: true,
    },
  ];

  return (
    <>
      <section className="projects" id="projects">
        <div className="container">
          <div
            className="row text-center text-white"
            data-aos="zoom-in-up"
            data-aos-duration="1000"
          >
            <h6 className="text-white-50">Projects</h6>
            <h2 className="about-heading mb-5">
              View My Latest <span className="wordpress-color">Works </span>
              <br />
            </h2>
          </div>
          <div className="row justify-content-center">
            {projectsData
              .slice()
              .reverse()
              .map((project) => (
                <a
                  key={project.id}
                  href={project.link}
                  target={project.link !== "#" ? "blank" : "_self"}
                  className="col-lg-4 col-md-6 mb-4 text-decoration-none"
                >
                  <div
                    className="project-card"
                    data-aos="zoom-in"
                    data-aos-duration="1000"
                  >
                    <div
                      className={`card-img ${
                        project.hasSpecialBackground ? "bg-dark" : ""
                      }`}
                    >
                      <img
                        className={`img-fluid ${
                          project.hasSpecialBackground
                            ? "object-fit-contain"
                            : ""
                        }`}
                        src={project.image}
                        alt={project.alt}
                      />
                    </div>
                    <div className="card-text p-4">
                      <p className="wordpress-color">{project.technologies}</p>
                      <h5 className="text-white-50 fw-bold fs-4">
                        {project.title}
                      </h5>
                    </div>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
