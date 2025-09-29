import React from 'react';

const Home = () => (
  <section id="home" className="home-section">
    <div className="home-content">
      <h1>Welcome to HEARTBEAT</h1>
      <p>Achieve your fitness goals with our expert trainers and modern facilities.</p>
      <a href="#classes" className="cta-btn">View Classes</a>
    </div>
  <img src={require('../assets/img/gym-02.png')} alt="Gym facility" className="home-img" />
  </section>
);

export default Home;
