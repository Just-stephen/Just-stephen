import React from 'react';

const About = () => (
  <section id="about" className="about-section">
    <h2>About Us</h2>
    <p>HEARTBEAT is dedicated to helping you reach your fitness goals. Our state-of-the-art equipment, experienced trainers, and friendly community make us the best choice for your fitness journey.</p>
  <img src={require('../assets/img/extended.png')} alt="About Heartbeat Gym" className="about-img" />
  </section>
);

export default About;
