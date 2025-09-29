import React, { useState } from 'react';
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import AboutPage from './components/AboutPage';
import Trainers from './components/Trainers';
import Classes from './components/Classes';
import Pricing from './components/Pricing';
import Success from './components/Success';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Subscription from './components/Subscription';
import Modal from './components/Modal';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  const openModal = (content) => {
    setModalContent(content);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setModalContent(null);
  };

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/" element={
            <>
              <Home openModal={openModal} />
              <About openModal={openModal} />
              <Trainers openModal={openModal} />
              <Classes openModal={openModal} />
              <Pricing openModal={openModal} />
              <Success openModal={openModal} />
              <Gallery openModal={openModal} />
              <Testimonials openModal={openModal} />
              <Subscription openModal={openModal} />
              <Contact openModal={openModal} />
            </>
          } />
        </Routes>
        <Modal isOpen={modalOpen} onClose={closeModal}>{modalContent}</Modal>
      </div>
    </Router>
  );
}

export default App;
