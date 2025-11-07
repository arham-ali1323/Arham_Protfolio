import React from 'react';

const About = () => {
  return (
    <section className="container about" id="about">
      <div className="main-title">
        <h2>About <span>me</span><span className="bg-text">my stats</span></h2>
      </div>
      <div className="about-container">
        <div className="left-about">
          <h4>Information About me</h4>
          <p>
            I am a dedicated web developer with a passion for creating efficient and user-friendly web applications. Skilled in HTML, CSS, JavaScript, and React, I strive to deliver high-quality projects that meet client needs.
          </p>
          <div className="btn-con">
            <a href="#" className="main-btn">
              <span className="btn-text">Download CV</span>
              <span className="btn-icon"><i className="fas fa-download"></i></span>
            </a>
          </div>
        </div>
        <div className="right-about">
          <div className="about-item">
            <div className="abt-text">
              <p className="large-text">15+</p>
              <p className="small-text">Projects <br /> Completed</p>
            </div>
          </div>
          <div className="about-item">
            <div className="abt-text">
              <p className="large-text">05+</p>
              <p className="small-text">Years of <br /> experience</p>
            </div>
          </div>
          <div className="about-item">
            <div className="abt-text">
              <p className="large-text">12+</p>
              <p className="small-text">Happy <br /> Clients</p>
            </div>
          </div>
          <div className="about-item">
            <div className="abt-text">
              <p className="large-text">30+</p>
              <p className="small-text">Customer <br /> reviews</p>
            </div>
          </div>
        </div>
      </div>
      <div className="about-stats">
        <h4 className="stat-title">My Skills</h4>
        <div className="progress-bars">
          <div className="progress-bar">
            <p className="prog-title">HTML5</p>
            <div className="progress-con">
              <p className="prog-text">90%</p>
              <div className="progress">
                <span className="html"></span>
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <p className="prog-title">CSS3</p>
            <div className="progress-con">
              <p className="prog-text">85%</p>
              <div className="progress">
                <span className="css"></span>
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <p className="prog-title">Bootstrap-5</p>
            <div className="progress-con">
              <p className="prog-text">90%</p>
              <div className="progress">
                <span className="css"></span>
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <p className="prog-title">Tailwind-CSS</p>
            <div className="progress-con">
              <p className="prog-text">80%</p>
              <div className="progress">
                <span className="css"></span>
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <p className="prog-title">JavaScript</p>
            <div className="progress-con">
              <p className="prog-text">80%</p>
              <div className="progress">
                <span className="js"></span>
              </div>
            </div>
          </div>
          <div className="progress-bar">
            <p className="prog-title">ReactJS</p>
            <div className="progress-con">
              <p className="prog-text">75%</p>
              <div className="progress">
                <span className="react"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h4 className="stat-title">My Timeline</h4>
      <div className="timeline">
        <div className="timeline-item">
          <div className="tl-icon">
            <i className="fas fa-briefcase"></i>
          </div>
          <p className="tl-duration">2022 - Present</p>
          <h5>Front-End Web Developer<span> - Independent / Self-Taught</span></h5>
          <p>
            Built responsive web applications using React.js, Bootstrap, and Tailwind CSS.
            Focused on clean UI, performance optimization, and collaboration using GitHub and Agile methods.
          </p>
        </div>
        <div className="timeline-item">
          <div className="tl-icon">
            <i className="fas fa-briefcase"></i>
          </div>
          <p className="tl-duration">2020 - 2024</p>
          <h5>Bachelor of Economics<span> - University of Sahiwal</span></h5>
          <p>
            Completed coursework in economics with a GPA of 2.9. Conducted a research project on climate change impact and presented findings at a regional science fair.
            Mentored peers in math and science and contributed to STEM outreach.
          </p>
        </div>
        <div className="timeline-item">
          <div className="tl-icon">
            <i className="fas fa-project-diagram"></i>
          </div>
          <p className="tl-duration">2022 - 2024</p>
          <h5>Key Projects<span> - Personal / Academic</span></h5>
          <p>
            • Portfolio Website – React & Bootstrap portfolio showcasing projects and testimonials.<br />
            • Car Rental App – React Router & component state for dynamic vehicle pages.<br />
            • News Infinite Scroll App – Real-time API fetching with infinite scroll in React.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
