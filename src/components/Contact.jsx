import React from 'react';

const Contact = () => {
  return (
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
                  <span>Location:</span>
                </div>
                <p> Sahiwal, Punjab, Pakistan</p>
              </div>
              <div className="contact-item">
                <div className="icon">
                  <i className="fas fa-envelope"></i>
                  <span>Email :</span>
                </div>
                <p>
                  <span>arhamansaree@gmail.com</span>
                </p>
              </div>
              <div className="contact-item">
                <div className="icon">
                  <i className="fas fa-user-graduate"></i>
                  <span>Education :</span>
                </div>
                <p>
                  <span> Bachelor's in Economics</span>
                </p>
              </div>
              <div className="contact-item">
                <div className="icon">
                  <i className="fas fa-user-graduate"></i>
                  <span>Mobile Number:</span>
                </div>
                <p>
                  <span> +92 3211051323</span>
                </p>
              </div>
              <div className="contact-item">
                <div className="icon">
                  <i className="fas fa-globe-africa"></i>
                  <span>Languages:</span>
                </div>
                <p>
                  <span> Urdu, English, Punjabi, Hindi</span>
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
  );
};

export default Contact;
