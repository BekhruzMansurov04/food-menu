import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  // Oynani ochish va yopish uchun holat (state)
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Call request data:', form);
    alert("So'rov muvaffaqiyatli yuborildi!");
    setForm({ name: '', phone: '' });
    setIsOpen(false); // Yuborilgandan keyin oynani yopish
  };

  const cities = [
    'Tashkent', 'Samarkand', 'Bukhara', 'Khiva', 'Andijan', 
    'Namangan', 'Fergana', 'Nukus', 'Termez', 'Karshi', 
    'Urgench', 'Jizzakh', 'Gulistan', 'Navoiy', 'Margilan'
  ];

  return (
    <footer className="footer-container">
      <div className="footer-content">
        
        {/* Markaziy qism: Shaharlar, Mualliflik huquqi va Linklar */}
        <div className="footer-center">
          <div className="cities-section">
            <h4 className="cities-title">CITIES</h4>
            <div className="cities-list">
              {cities.map((city, index) => (
                <span key={city}>
                  {city} {index < cities.length - 1 && <span className="bullet">•</span>}
                </span>
              ))}
            </div>
          </div>

          <p className="copyright">
            © 2025 Restaurant Menu Service. All rights reserved.
          </p>

          <div className="footer-links">
            <Link to="/">Restaurants</Link> | 
            <Link to="/restaurants">Food History</Link> | 
            <Link to="/about">About Our Service</Link> | 
            <Link to="/login">Login</Link>
          </div>
        </div>

        {/* Agar isOpen true bo'lsa, oyna ochiladi */}
        {isOpen && (
          <div className="request-card-overlay">
            <form className="request-card" onSubmit={handleSubmit}>
              <div className="card-header">
                <h3>Request a Call</h3>
                <button 
                  type="button" 
                  className="close-btn" 
                  onClick={() => setIsOpen(false)} // Yopish tugmasi
                >
                  ×
                </button>
              </div>
              
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={form.name}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="form-group">
                <label>Your Phone</label>
                <div className="phone-input-wrapper">
                  <select className="country-select" defaultValue="uz">
                    <option value="uz">uz +998</option>
                  </select>
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="901234567" 
                    value={form.phone}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>

              <button type="submit" className="send-request-btn">Send Request</button>
            </form>
          </div>
        )}
      </div>

      {/* Floating telefon tugmasi - bosilganda isOpen holatini teskari qiladi */}
      <div className="floating-phone-btn" onClick={() => setIsOpen(!isOpen)}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;

