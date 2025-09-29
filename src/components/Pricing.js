/* eslint-disable no-undef */
import React, { useState } from "react";


const pricingPlans = [
  {
    name: 'Daily',
    price: '₦2,000',
    features: ['24-hour access', 'Locker room', '1 group class'],
    details: 'Perfect for visitors or those who want to try out the gym for a day.'
  },
  {
    name: 'Monthly',
    price: '₦15,000',
    features: ['Unlimited gym access', 'Locker room', 'Unlimited group classes', 'Free fitness assessment'],
    details: 'Best value for regular members who want full access and classes every month.'
  },
  {
    name: 'Yearly',
    price: '₦180,000',
    features: ['All Monthly features', 'Personal trainer (4 sessions/mo)', 'Sauna & Spa access'],
    details: 'Ultimate plan for committed members, with extra perks and savings.'
  }
];

const MembershipForm = ({ plan, onSuccess }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', plan: plan.name });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) {
      setError('Please fill in all fields.');
      return;
    }
    setSubmitted(true);
    setError('');
    if (onSuccess) onSuccess();
  };
  if (submitted) return <div style={{textAlign:'center'}}><h2>Thank you for joining {plan.name}!</h2><p>We will contact you soon to complete your membership.</p></div>;
  return (
    <form onSubmit={handleSubmit} style={{maxWidth:'350px',margin:'0 auto',textAlign:'left'}}>
      <h2>Join {plan.name} Plan</h2>
      <div style={{marginBottom:'1rem'}}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} required style={{width:'100%'}} />
      </div>
      <div style={{marginBottom:'1rem'}}>
        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} required style={{width:'100%'}} />
      </div>
      <div style={{marginBottom:'1rem'}}>
        <label>Phone</label>
        <input name="phone" value={form.phone} onChange={handleChange} required style={{width:'100%'}} />
      </div>
      <div style={{marginBottom:'1rem'}}>
        <label>Plan</label>
        <input value={plan.name} disabled style={{width:'100%'}} />
      </div>
      {/* Payment integration can go here */}
      {error && <div style={{color:'red',marginBottom:'1rem'}}>{error}</div>}
      <button type="submit" style={{width:'100%',background:'#ffb300',color:'#fff',border:'none',padding:'0.75rem',borderRadius:'8px',fontWeight:'bold'}}>Subscribe</button>
    </form>
  );
};

const Pricing = ({ openModal }) => {
  if (typeof openModal !== 'function') {
    console.error('openModal prop is required and must be a function.');
    return (
      <section id="pricing" className="pricing-section">
        <h2>Membership Plans</h2>
        <p style={{color:'red'}}>Error: openModal prop is missing or invalid.</p>
      </section>
    );
  }
  return (
    <section id="pricing" className="pricing-section">
      <h2>Membership Plans</h2>
      <div className="pricing-list">
        {pricingPlans.map((plan, idx) => (
          <div
            className={`pricing-card${plan.name === 'Monthly' ? ' popular' : ''}`}
            key={plan.name}
          >
            <h3>{plan.name}</h3>
            <p className="price">{plan.price}</p>
            <ul>
              {plan.features.map((f,i) => <li key={i}>{f}</li>)}
            </ul>
            <div className="pricing-actions">
              <button
                onClick={() => openModal(<MembershipForm plan={plan} />)}
              >Join Now</button>
              <button
                onClick={() => openModal(
                  <div style={{textAlign:'center'}}>
                    <h2>{plan.name} Plan</h2>
                    <p style={{fontSize:'2rem',color:'#ffb300'}}>{plan.price}</p>
                    <ul style={{textAlign:'left',display:'inline-block'}}>
                      {plan.features.map((f,i) => <li key={i}>{f}</li>)}
                    </ul>
                    <p style={{marginTop:'1rem'}}>{plan.details}</p>
                  </div>
                )}
              >View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
