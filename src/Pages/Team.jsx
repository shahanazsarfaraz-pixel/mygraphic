
import { Link } from "react-router-dom";

function Team() {
  const members = [
    { image: 1, name: "John Doe", role: "Web Designer" },
    { image: 2, name: "Jane Smith", role: "Developer" },
    { image: 3, name: "David Smith", role: "SEO Expert" },
    { image: 2, name: "Sarah Khan", role: "Marketing Expert" },
    { image: 3, name: "Ali Ahmed", role: "UI Designer" },
    { image: 1, name: "Michael", role: "Developer" },
  ];

  return (
    <div className="container-xxl py-5">
      <div className="container">

        {/* Heading */}
        <div
          className="text-center mx-auto mb-5 wow fadeInUp"
          data-wow-delay="0.1s"
          style={{ maxWidth: "600px" }}
        >
          <h6 className="section-title bg-white text-center text-primary px-3">
            Our Team
          </h6>

          <h1 className="display-6 mb-4">
            We Are A Creative Team For Your Dream Project
          </h1>
        </div>

        {/* Team Members */}
        <div className="row g-4">

          {members.map((member, index) => (
            <div
              className="col-lg-4 col-md-6 wow fadeInUp"
              data-wow-delay={`${0.1 * (index + 1)}s`}
              key={index}
            >

              <div className="team-item text-center p-4">

                <img
                  className="img-fluid border rounded-circle w-75 p-2 mb-4"
                  src={`/img/team-${member.image}.jpg`}
                  alt={member.name}
                />

                <div className="team-text">

                  <div className="team-title">
                    <h5>{member.name}</h5>
                    <span>{member.role}</span>
                  </div>

                  {/* Social Links */}
                  <div className="team-social">

                    <Link
                      to="/"
                      className="btn btn-square btn-primary rounded-circle"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </Link>

                    <Link
                      to="/"
                      className="btn btn-square btn-primary rounded-circle"
                    >
                      <i className="fab fa-twitter"></i>
                    </Link>

                    <Link
                      to="/"
                      className="btn btn-square btn-primary rounded-circle"
                    >
                      <i className="fab fa-instagram"></i>
                    </Link>

                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default Team;
