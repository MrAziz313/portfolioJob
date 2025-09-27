import React from "react";

const Experience = () => {
  const professionalStats = [
    {
      id: 1,
      number: "1+",
      title: "Years Experience",
      subtitle: "Full-Stack Development",
      icon: "ri-briefcase-line",
    },
    {
      id: 2,
      number: "15+",
      title: "Projects Delivered",
      subtitle: "Web Applications",
      icon: "ri-folder-check-line",
    },
    {
      id: 3,
      number: "100%",
      title: "Success Rate",
      subtitle: "On-Time Delivery",
      icon: "ri-trophy-line",
    },
    {
      id: 4,
      number: "4",
      title: "Core Technologies",
      subtitle: "MERN Stack",
      icon: "ri-settings-3-line",
    },
  ];

  return (
    <section className="py-5 py-md-6">
      <div className="container  px-sm-4 px-lg-5">
        {/* Professional Header */}
        <div className="row mb-5" data-aos="fade-up" data-aos-duration="1000">
          <div className="col-12 text-center">
            <h6 className="text-white-50 fs-6 fs-sm-5 mb-3 text-uppercase tracking-wide">
              Professional Overview
            </h6>
            <h2 className="text-white fs-3 fs-sm-2 fs-md-1 fw-bold mb-4">
              Expertise & <span className="wordpress-color">Experience</span>
            </h2>
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <p className="text-white-50 fs-6 fs-sm-5 lh-base">
                  Dedicated MERN Stack Developer with proven track record in
                  delivering scalable web solutions. Specialized in modern
                  JavaScript frameworks and full-stack development
                  methodologies.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Professional Stats Cards */}
        <div className="row g-2 g-sm-3 mb-5">
          {professionalStats.map((stat) => (
            <div key={stat.id} className="col-6 col-lg-3">
              <div
                className="professional-card h-100 exp-cards-bg p-4 p-md-5 text-center  border border-secondary rounded-3 position-relative overflow-hidden"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={stat.id * 100}
              >
                {/* Background Pattern */}
                <div className="card-pattern position-absolute top-0 start-0 w-100 h-100 opacity-10"></div>

                {/* Content */}
                <div className="position-relative z-1">
                  <div className="icon-wrapper mb-3">
                    <i className={`${stat.icon}  fs-2 fs-md-1`}></i>
                  </div>
                  <h3 className=" text-black fw-bold mb-2 fs-2 fs-sm-1 display-6">
                    {stat.number}
                  </h3>
                  <h5 className=" text-black fw-semibold mb-2 fs-6 fs-sm-5">
                    {stat.title}
                  </h5>
                  <p className=" text-black  mb-0 fs-7 fs-sm-6 lh-sm">
                    {stat.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Professional Summary */}
        <div className="row">
          <div className="col-12">
            <div
              className="professional-summary bg-gradient p-4 p-md-5 rounded-4 border border-secondary"
              data-aos="zoom-in"
              data-aos-duration="1000"
            >
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <h4 className="text-white fw-bold mb-3 fs-5 fs-sm-4">
                    <i className="ri-code-s-slash-line wordpress-color me-2"></i>
                    Technical Proficiency
                  </h4>
                  <p className="text-white-50 mb-3 fs-6 fs-sm-5 lh-base">
                    Proficient in MongoDB, Express.js, React.js, React.Native, and
                    Node.js ecosystem. Experienced in building RESTful APIs,
                    implementing responsive designs, and deploying scalable
                    applications.
                  </p>
                  <div className="tech-stack d-flex flex-wrap gap-2">
                    {[
                      "MongoDB",
                      "Express.js",
                      "React.js",
                      "React.Native",
                      "Node.js",
                      "JavaScript",
                      "HTML/CSS",
                    ].map((tech, index) => (
                      <span
                        key={index}
                        className="badge bg-dark border border-secondary text-white-50 px-3 py-2 fs-7 fs-sm-6"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="col-lg-4 text-center text-lg-end mt-4 mt-lg-0">
                  <div className="professional-badge p-3 rounded-3 bg-dark border border-secondary d-inline-block">
                    <i className="ri-award-line wordpress-color fs-1 mb-2 d-block"></i>
                    <h6 className="text-white fw-bold mb-1 fs-6">Certified</h6>
                    <p className="text-white-50 mb-0 fs-7">
                      Full-Stack Developer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
