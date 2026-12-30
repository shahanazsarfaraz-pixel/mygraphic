
function Project() {
  const projects = Array.from({ length: 10 }, (_, index) => index + 1);

  return (
    <div className="container-xxl py-5">
      <div className="container">

        <div
          className="text-center mx-auto mb-5 wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: "600px" }}
        >
          <h6 className="section-title bg-white text-center text-primary px-3">
            Our Projects
          </h6>

          <h1 className="display-6 mb-4">
            Learn More About Our Complete Projects
          </h1>
        </div>

        <div className="row g-4">
          {projects.map((number) => (
            <div className="col-lg-4 col-md-6" key={number}>
              <div className="project-item border rounded h-100 p-4">

                <div className="position-relative mb-4">
                  <img
                    className="img-fluid rounded"
                    src={`/img/project-${number}.jpg`}
                    alt={`Project ${number}`}
                  />

                  <a
                    href={`/img/project-${number}.jpg`}
                    target="_blank"
                    rel="noreferrer"
                    className="position-absolute top-0 end-0 p-3"
                  >
                    <i className="fa fa-eye fa-2x"></i>
                  </a>
                </div>

                <h6>UI / UX Design</h6>
                <span>
                  Digital agency website design and development
                </span>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Project;
