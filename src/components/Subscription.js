import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';

const Subscription = () => {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Please enter a valid email address.');
      setSuccess(false);
      return;
    }
    setSuccess(true);
    setError('');
    setEmail('');
  };

  return (
    <Card className="subscription-section" style={{maxWidth:'400px',margin:'2rem auto',padding:'1.5rem',borderRadius:'12px',boxShadow:'0 2px 8px rgba(0,0,0,0.08)'}}>
      <Card.Body>
        <Card.Title>Subscribe for Updates</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Group controlId="formEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </Form.Group>
          <Button variant="primary" type="submit" style={{marginTop:'1rem',width:'100%'}}>Subscribe</Button>
        </Form>
        {success && <Alert variant="success" style={{marginTop:'1rem'}}>Thank you for subscribing!</Alert>}
        {error && <Alert variant="danger" style={{marginTop:'1rem'}}>{error}</Alert>}
      </Card.Body>
    </Card>
  );
};

export default Subscription;
