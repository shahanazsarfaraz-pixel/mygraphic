
function Features() {
  return (
    <div className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">

          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
            <div className="h-100">

              <h6 className="section-title bg-white text-start text-primary pe-3">
                Why Choose Us
              </h6>

              <h1 className="display-6 mb-4">
                Why People Trust Us? Learn About Us!
              </h1>

              <p className="mb-4">
                Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit.
                Aliqu diam amet diam et eos.
              </p>

              {[
                ["Digital Marketing", 85],
                ["SEO & Backlinks", 90],
                ["Design & Development", 95],
              ].map(([title, percent]) => (
                <div className="col-12 mb-4" key={title}>
                  <div className="skill">
                    <div className="d-flex justify-content-between">
                      <p className="mb-2">{title}</p>
                      <p className="mb-2">{percent}%</p>
                    </div>

                    <div className="progress">
                      <div
                        className="progress-bar bg-primary"
                        role="progressbar"
                        style={{ width: `${percent}%` }}
                        aria-valuenow={percent}
                        aria-valuemin="0"
                        aria-valuemax="100"
                      ></div>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>

          <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="img-border">
              <img className="img-fluid" src="/img/feature.jpg" alt="Features" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Features;
