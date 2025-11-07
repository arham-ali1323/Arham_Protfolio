import React from "react";

const Portfolio = () => {
  return (
    <section className="container" id="portfolio">
      <div className="main-title">
        <h2>
          My <span>Portfolio</span>
          <span className="bg-text">My Work</span>
        </h2>
      </div>
      <p className="port-text">
        Here is some of my work that I've done in various programming languages.
      </p>
      <div className="portfolios">
        <div className="portfolio-item">
          <div className="image">
            <img
              src="https://picsum.photos/id/2/400/300"
              alt="E-commerce Website"
            />
          </div>
          <div className="hover-items">
            <h3>E-commerce Website</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="portfolio-item">
          <div className="image">
            <img
              src="https://picsum.photos/id/3/400/300"
              alt="Portfolio Site"
            />
          </div>
          <div className="hover-items">
            <h3>Portfolio Site</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="portfolio-item">
          <div className="image">
            <img src="https://picsum.photos/id/4/400/300" alt="Blog Platform" />
          </div>
          <div className="hover-items">
            <h3>Blog Platform</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="portfolio-item">
          <div className="image">
            <img src="https://picsum.photos/id/5/400/300" alt="Mobile App" />
          </div>
          <div className="hover-items">
            <h3>Mobile App</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="portfolio-item">
          <div className="image">
            <img
              src="https://picsum.photos/id/6/400/300"
              alt="Dashboard UI"
            />
          </div>
          <div className="hover-items">
            <h3>Dashboard UI</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="portfolio-item">
          <div className="image">
            <img src="https://picsum.photos/id/7/400/300" alt="Landing Page" />
          </div>
          <div className="hover-items">
            <h3>Landing Page</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="portfolio-item">
          <div className="image">
            <img
              src="https://picsum.photos/id/8/400/300"
              alt="API Integration"
            />
          </div>
          <div className="hover-items">
            <h3>API Integration</h3>
            <div className="icons">
              <a href="https://github.com/arham-ali1323" className="icon">
                <i className="fab fa-github"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-973359289/"
                className="icon"
              >
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
