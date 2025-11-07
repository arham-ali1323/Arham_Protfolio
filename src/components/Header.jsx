import React from 'react';
import logo from '../../img/hero.jpg';

const Header = () => {
  return (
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
  );
};

export default Header;
