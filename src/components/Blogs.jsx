import React from 'react';

const Blogs = () => {
  return (
    <section className="container" id="blogs">
      <div className="blogs-content">
        <div className="main-title">
          <h2>My <span>Blogs</span><span className="bg-text">My Blogs</span></h2>
        </div>
        <div className="blogs">
          <div className="blog">
            <img src="https://picsum.photos/id/9/400/300" alt="" />
            <div className="blog-text">
              <h4>
                Building Responsive Websites
              </h4>
              <p>
                Learn the basics of creating responsive web designs that work on all devices.
              </p>
            </div>
          </div>
          <div className="blog">
            <img src="https://picsum.photos/id/10/400/300" alt="" />
            <div className="blog-text">
              <h4>
                Mastering Web Design
              </h4>
              <p>
                Tips and techniques to become proficient in web design and user experience.
              </p>
            </div>
          </div>
          <div className="blog">
            <img src="https://picsum.photos/id/11/400/300" alt="" />
            <div className="blog-text">
              <h4>
                Quick Start to Web Design
              </h4>
              <p>
                A 10-day guide to getting started with web design fundamentals.
              </p>
            </div>
          </div>
          <div className="blog">
            <img src="https://picsum.photos/id/12/400/300" alt="" />
            <div className="blog-text">
              <h4>
                Debugging with Web Inspector
              </h4>
              <p>
                How to use browser tools to debug and improve your web applications.
              </p>
            </div>
          </div>
          <div className="blog">
            <img src="https://picsum.photos/id/13/400/300" alt="" />
            <div className="blog-text">
              <h4>
                Introduction to UI Design
              </h4>
              <p>
                Basics of user interface design for web and mobile applications.
              </p>
            </div>
          </div>
          <div className="blog">
            <img src="https://picsum.photos/id/14/400/300" alt="" />
            <div className="blog-text">
              <h4>
                Essentials of Web Design
              </h4>
              <p>
                Key concepts and best practices in modern web design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
