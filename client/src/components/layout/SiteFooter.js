import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-2">
      <div className="container mt-3">
        <div className="row">
          <div className="col-md-6">
            <p>&copy; {new Date().getFullYear()} SimTrade Hub. All rights reserved.</p>
            <p>Virtual equity trading simulator.</p>
          </div>
          <div className="col-md-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled text-decoration-none">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
