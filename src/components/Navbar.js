
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home', isRoute: true },
  { to: '/about', label: 'About', isRoute: true },
  { href: '#trainers', label: 'Trainers' },
  { href: '#classes', label: 'Classes' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#success', label: 'Success Stories' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

const CustomNavbar = () => (
  <Navbar bg="dark" variant="dark" expand="md" fixed="top" collapseOnSelect>
    <Container>
      <Navbar.Brand as={Link} to="/" style={{fontWeight:'bold',letterSpacing:'2px'}}>HEARTBEAT</Navbar.Brand>
      <Navbar.Toggle aria-controls="main-navbar-nav" />
      <Navbar.Collapse id="main-navbar-nav">
        <Nav className="ms-auto">
          {navLinks.map((link, idx) => (
            link.isRoute ? (
              <Nav.Link as={Link} to={link.to} key={link.to}>{link.label}</Nav.Link>
            ) : (
              <Nav.Link key={link.href} href={link.href}>{link.label}</Nav.Link>
            )
          ))}
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
);

export default CustomNavbar;
