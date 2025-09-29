import React from 'react';

const Classes = () => (
  <section id="classes" className="classes-section">
    <h2>Our Classes</h2>
    <div className="classes-list">
      <div className="class-card">
  <img src={require('../assets/img/lunges.png')} alt="Lunges class" />
        <h3>Strength Training</h3>
      </div>
      <div className="class-card">
  <img src={require('../assets/img/yoga-pose.png')} alt="Yoga class" />
        <h3>Yoga</h3>
      </div>
      <div className="class-card">
  <img src={require('../assets/img/dumble.png')} alt="HIIT class" />
        <h3>HIIT</h3>
      </div>
    </div>
  </section>
);

export default Classes;
