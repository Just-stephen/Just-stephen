
const Contact = ({ openModal }) => (
  <section id="contact" className="contact-section">
    <h2 style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'0.5rem'}}>
      Contact & Booking
      <span
        style={{cursor:'pointer',fontSize:'1.3em',color:'#ffb300'}}
        title="Help"
        onClick={() => openModal(
          <div style={{textAlign:'center'}}>
            <h2>Contact & Booking Help</h2>
            <p>Fill out the form to book a class or contact us. Please provide accurate information so we can confirm your booking or respond to your inquiry.</p>
            <ul style={{textAlign:'left',display:'inline-block'}}>
              <li><b>Name</b>: Your full name</li>
              <li><b>Email</b>: For booking confirmation</li>
              <li><b>Phone</b>: For urgent updates</li>
              <li><b>Date</b>: Preferred class date</li>
              <li><b>Class</b>: Select the class you want to book</li>
              <li><b>Message</b>: Any additional info or questions</li>
            </ul>
          </div>
        )}
      >
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="#ffb300" strokeWidth="2"/><path d="M12 8v4" stroke="#ffb300" strokeWidth="2" strokeLinecap="round"/><circle cx="12" cy="16" r="1" fill="#ffb300"/></svg>
      </span>
    </h2>
    <form className="contact-form">
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <input type="tel" placeholder="Your Phone" required />
      <input type="date" placeholder="Preferred Date" required />
      <select required>
        <option value="">Select Class</option>
        <option value="strength">Strength Training</option>
        <option value="yoga">Yoga</option>
        <option value="hiit">HIIT</option>
      </select>
      <textarea placeholder="Your Message" required></textarea>
      <button type="submit">Book Now</button>
    </form>
    <div className="contact-info">
      <p>Email: info@heartbeatgym.com</p>
      <p>Phone: +123 456 7890</p>
      <p>Address: 123 Fitness St, Workout City</p>
    </div>
  </section>
);

export default Contact;
