
const testimonials = [
  { name: 'Alex', text: '"Great trainers and amazing atmosphere!"', details: 'Alex has been a member for 2 years and loves the group classes and friendly staff.' },
  { name: 'Maria', text: '"I achieved my fitness goals thanks to HEARTBEAT."', details: 'Maria joined to get in shape for her wedding and exceeded her goals with the help of our trainers.' },
  { name: 'Chris', text: '"Modern equipment and friendly staff."', details: 'Chris appreciates the modern facilities and supportive community at Heartbeat.' }
];

const Testimonials = ({ openModal }) => (
  <section id="testimonials" className="testimonials-section">
    <h2>What Our Members Say</h2>
    <div className="testimonials-list">
      {testimonials.map((t, idx) => (
        <div
          className="testimonial-card"
          key={t.name}
          style={{cursor:'pointer'}}
          onClick={() => openModal(
            <div style={{textAlign:'center'}}>
              <h2>{t.name}</h2>
              <p style={{fontStyle:'italic'}}>{t.text}</p>
              <p style={{marginTop:'1rem'}}>{t.details}</p>
            </div>
          )}
        >
          <p>{t.text}</p>
          <span>- {t.name}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;
