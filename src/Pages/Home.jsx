
import { Link } from "react-router-dom";

function Home() {
  const stats = [
    {
      icon: "fa-certificate",
      title: "Years Experience",
      number: "10+",
    },
    {
      icon: "fa-users",
      title: "Team Members",
      number: "25+",
    },
    {
      icon: "fa-users",
      title: "Happy Clients",
      number: "500+",
    },
    {
      icon: "fa-check-circle",
      title: "Projects Done",
      number: "1200+",
    },
  ];

  const slides = [
    {
      image: "carousel-1.jpg",
      heading: "We Are Creative",
      title: "Creative & Innovative Digital Solutions",
      description:
        "We create modern websites and digital experiences to grow your business.",
    },
    {
      image: "carousel-2.jpg",
      heading: "Digital Excellence",
      title: "Transform Your Ideas Into Reality",
      description:
        "Our expert team builds powerful digital solutions for your success.",
    },
    {
      image: "carousel-3.jpg",
      heading: "Grow Your Business",
      title: "Smart Solutions For Your Business",
      description:
        "Take your business to the next level with our creative strategies.",
    },
  ];

  return (
    <>
      {/* Hero Carousel */}
      <div className="container-fluid p-0 mb-5">
        <div
          id="header-carousel"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          {/* Indicators */}
          <div className="carousel-indicators">
            {slides.map((slide, index) => (
              <button
                key={index}
                type="button"
                data-bs-target="#header-carousel"
                data-bs-slide-to={index}
                className={index === 0 ? "active" : ""}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Slides */}
          <div className="carousel-inner">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`carousel-item ${
                  index === 0 ? "active" : ""
                }`}
              >
                <img
                  className="w-100"
                  src={`/img/${slide.image}`}
                  alt={slide.heading}
                  style={{
                    height: "650px",
                    objectFit: "cover",
                  }}
                />

                <div className="carousel-caption d-flex align-items-center justify-content-center">
                  <div
                    className="text-center p-3"
                    style={{ maxWidth: "900px" }}
                  >
                    <h5 className="text-white text-uppercase mb-3 animated zoomIn">
                      {slide.heading}
                    </h5>

                    <h1 className="display-2 text-white fw-bold mb-4 animated zoomIn">
                      {slide.title}
                    </h1>

                    <p className="fs-5 text-white mb-4 animated fadeInUp">
                      {slide.description}
                    </p>

                    <Link
                      to="/about"
                      className="btn btn-primary rounded-pill py-3 px-5 me-3"
                    >
                      Read More
                    </Link>

                    <Link
                      to="/contact"
                      className="btn btn-outline-light rounded-pill py-3 px-5"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Previous Button */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" />
            <span className="visually-hidden">Previous</span>
          </button>

          {/* Next Button */}
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#header-carousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-4">

            {stats.map((stat, index) => (
              <div
                className="col-lg-3 col-md-6"
                key={index}
              >
                <div className="fact-item bg-light rounded text-center h-100 p-5 shadow-sm">

                  <i
                    className={`fa ${stat.icon} fa-4x text-primary mb-4`}
                  />

                  <h5 className="mb-3">
                    {stat.title}
                  </h5>

                  <h1 className="display-5 fw-bold text-primary mb-0">
                    {stat.number}
                  </h1>

                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 align-items-center">

            <div className="col-lg-6">
              <div className="img-border">
                <img
                  src="/img/about.jpg"
                  className="img-fluid rounded"
                  alt="About our company"
                />
              </div>
            </div>

            <div className="col-lg-6">

              <h6 className="section-title bg-white text-start text-primary pe-3">
                Welcome To DGcom
              </h6>

              <h1 className="display-6 mb-4">
                We Create Digital Solutions For Your Business
              </h1>

              <p className="mb-4">
                We are a creative digital agency providing modern
                web design, development, SEO and digital marketing
                services to help businesses grow online.
              </p>

              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <h5>
                    <i className="fa fa-check text-primary me-2" />
                    Creative Design
                  </h5>
                </div>

                <div className="col-sm-6">
                  <h5>
                    <i className="fa fa-check text-primary me-2" />
                    Professional Team
                  </h5>
                </div>

                <div className="col-sm-6">
                  <h5>
                    <i className="fa fa-check text-primary me-2" />
                    Quality Services
                  </h5>
                </div>

                <div className="col-sm-6">
                  <h5>
                    <i className="fa fa-check text-primary me-2" />
                    24/7 Support
                  </h5>
                </div>
              </div>

              <Link
                to="/about"
                className="btn btn-primary rounded-pill py-3 px-5"
              >
                Explore More
              </Link>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
