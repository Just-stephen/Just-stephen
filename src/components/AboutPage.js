import React from 'react';

const AboutPage = () => (
  <div className="about-page" style={{maxWidth:'800px',margin:'3rem auto',padding:'2rem',background:'#fff',borderRadius:'24px',boxShadow:'0 2px 16px rgba(0,0,0,0.07)'}}>
    <h1>About HEARTBEAT</h1>
    <p style={{fontSize:'1.15rem',marginTop:'1.5rem'}}>HEARTBEAT is dedicated to helping you reach your fitness goals. Our state-of-the-art equipment, experienced trainers, and friendly community make us the best choice for your fitness journey.</p>
    <img src={require('../assets/img/extended.png')} alt="About Heartbeat Gym" style={{width:'100%',maxWidth:'350px',borderRadius:'16px',margin:'2rem auto',display:'block'}} />
    <h2>Why Choose Us?</h2>
    <ul style={{fontSize:'1.1rem',marginTop:'1rem'}}>
      <li>Modern, clean, and safe facilities</li>
      <li>Expert trainers for all fitness levels</li>
      <li>Wide variety of classes and programs</li>
      <li>Supportive and inclusive community</li>
      <li>Flexible membership options</li>
    </ul>
    <h2 style={{marginTop:'2rem'}}>Our Mission</h2>
    <p>To inspire and empower every member to live a healthier, happier life through fitness, education, and community support.</p>
  </div>
);

export default AboutPage;
