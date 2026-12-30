
import { Link } from "react-router-dom";

function Service() {
  const services = [
    ["Web Design", 1],
    ["App Development", 2],
    ["SEO Optimization", 3],
    ["Social Marketing", 4],
    ["Email Marketing", 5],
    ["PPC Advertising", 6],
  ];

  return (
    <div className="container-xxl py-5">
      <div className="container">

        <div
          className="text-center mx-auto mb-5 wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: "600px" }}
        >
          <h6 className="section-title bg-white text-center text-primary px-3">
            Services
          </h6>

          <h1 className="display-6 mb-4">
            We Focus On Making The Best In All Sectors
          </h1>
        </div>

        <div className="row g-4">
          {services.map(([title, image]) => (
            <div className="col-lg-4 col-md-6 wow fadeInUp" key={image}>
              <Link
                to="/contact"
                className="service-item d-block rounded text-center h-100 p-4"
              >
                <img
                  className="img-fluid rounded mb-4"
                  src={`/img/service-${image}.jpg`}
                  alt={title}
                />
                <h4 className="mb-0">{title}</h4>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Service;
