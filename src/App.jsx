import React, { useEffect } from 'react'
import './App.css'
import logo from '../img/hero.jpg'

const App = () => {
  useEffect(() => {
    const controls = document.querySelectorAll('.control');
    controls.forEach(button => {
      button.addEventListener('click', function() {
        document.querySelector('.active-btn').classList.remove('active-btn');
        this.classList.add('active-btn');
        document.querySelector('.active').classList.remove('active');
        document.getElementById(button.dataset.id).classList.add('active');
      });
    });
    const themeBtn = document.querySelector('.theme-btn');
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
    });
  }, []);

  return (
    <>
      <div className="controls">
        <div className="control active-btn" data-id="home">
          <i className="fas fa-home"></i>
        </div>
        <div className="control" data-id="about">
          <i className="fas fa-user"></i>
        </div>
        <div className="control" data-id="portfolio">
          <i className="fas fa-briefcase"></i>
        </div>
        <div className="control" data-id="blogs">
          <i className="far fa-newspaper"></i>
        </div>
        <div className="control" data-id="contact">
          <i className="fas fa-envelope-open"></i>
        </div>
      </div>
      <div className="theme-btn">
        <i className="fas fa-adjust"></i>
      </div>
      <header className="container header active" id="home">
        <div className="header-content">
          <div className="left-header">
            <div className="h-shape"></div>
            <div className="image">
              <img src={logo} alt="" />
            </div>
          </div>
          <div className="right-header">
            <h1 className="name">
              Hi, I'm <span>Arham Ali.</span>
              A Web Developer.
            </h1>
            <p>
              I'm a Web Developer, I love to create beautiful and functional websites.
              I am a passionate Web Developer with experience in creating beautiful and functional websites. I specialize in front-end development using HTML, CSS, JavaScript, and frameworks like React.
            </p>
            <div className="btn-con">
              <a href="" className="main-btn">
                <span className="btn-text">Download CV</span>
                <span className="btn-icon"><i className="fas fa-download"></i></span>
              </a>
            </div>
          </div>
        </div>
      </header>
      <main>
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
        <section className="container" id="portfolio">
          <div className="main-title">
            <h2>My <span>Portfolio</span><span className="bg-text">My Work</span></h2>
          </div>
          <p className="port-text">
            Here is some of my work that I've done in various programming languages.
          </p>
          <div className="portfolios">
            <div className="portfolio-item">
              <div className="image">
                <img src="https://picsum.photos/id/2/400/300" alt="E-commerce Website" />
              </div>
              <div className="hover-items">
                <h3>E-commerce Website</h3>
                <div className="icons">
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
            <div className="portfolio-item">
              <div className="image">
                <img src="https://picsum.photos/id/3/400/300" alt="Portfolio Site" />
              </div>
              <div className="hover-items">
                <h3>Portfolio Site</h3>
                <div className="icons">
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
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
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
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
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
            <div className="portfolio-item">
              <div className="image">
                <img src="https://picsum.photos/id/6/400/300" alt="Dashboard UI" />
              </div>
              <div className="hover-items">
                <h3>Dashboard UI</h3>
                <div className="icons">
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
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
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
            <div className="portfolio-item">
              <div className="image">
                <img src="https://picsum.photos/id/8/400/300" alt="API Integration" />
              </div>
              <div className="hover-items">
                <h3>API Integration</h3>
                <div className="icons">
                  <a href="#" className="icon"><i className="fab fa-github"></i></a>
                  <a href="#" className="icon"><i className="fab fa-behance"></i></a>
                  <a href="#" className="icon"><i className="fab fa-youtube"></i></a>
                </div>
              </div>
            </div>
          </div>
        </section>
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
        <section className="container contact" id="contact">
          <div className="contact-container">
            <div className="main-title">
              <h2>Contact <span>Me</span><span className="bg-text">Contact</span></h2>
            </div>
            <div className="contact-content-con">
              <div className="left-contact">
                <h4>Contact me here</h4>
                <p>
                  Feel free to reach out for collaborations or inquiries about my work.
                </p>
                <div className="contact-info">
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fas fa-map-marker-alt"></i>
                      <span>Location</span>
                    </div>
                    <p>: Sahiwal, Punjab, Pakistan</p>
                  </div>
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fas fa-envelope"></i>
                      <span>Email</span>
                    </div>
                    <p>
                      <span>: arhamansaree@gmail.com</span>
                    </p>
                  </div>
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fas fa-user-graduate"></i>
                      <span>Education</span>
                    </div>
                    <p>
                      <span>: Bachelor's in Economics</span>
                    </p>
                  </div>
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fas fa-user-graduate"></i>
                      <span>Mobile Number</span>
                    </div>
                    <p>
                      <span>: +92 3211051323</span>
                    </p>
                  </div>
                  <div className="contact-item">
                    <div className="icon">
                      <i className="fas fa-globe-africa"></i>
                      <span>Languages</span>
                    </div>
                    <p>
                      <span>: Urdu, English, Punjabi, Hindi</span>
                    </p>
                  </div>
                </div>
                <div className="contact-icon">
                  <a href="www.facebook.com" target="_blank">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#" target="_blank">
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a href="https://github.com/arham-ali1323" target="_blank">
                    <i className="fab fa-github"></i>
                  </a>
                  <a href="#" target="_blank">
                    <i className="fab fa-youtube"></i>
                  </a>
                </div>
              </div>
              <div className="right-contact">
                <form action="" className="contact-form">
                  <div className="input-control i-c-2">
                    <input type="text" required placeholder="YOUR NAME" />
                    <input type="email" required placeholder="YOUR EMAIL" />
                  </div>
                  <div className="input-control">
                    <input type="text" required placeholder="ENTER SUBJECT" />
                  </div>
                  <div className="input-control">
                    <textarea name="" id="" cols="15" rows="8" placeholder="Message Here..."></textarea>
                  </div>
                  <div className="submit-btn">
                    <a href="#" className="main-btn">
                      <span className="btn-text">Download CV</span>
                      <span className="btn-icon"><i className="fas fa-download"></i></span>
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
