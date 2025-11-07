import React, { useEffect } from 'react';
import './App.css';
import Controls from './components/Controls';
import Header from './components/Header';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Blogs from './components/Blogs';
import Contact from './components/Contact';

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
      <Controls />
      <Header />
      <main>
        <About />
        <Portfolio />
        <Blogs />
        <Contact />
      </main>
    </>
  );
};

export default App;
