import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">GreenTonne</h3>
          <p className="text-gray-400">Your trusted platform for carbon credit trading and sustainability impact.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul>
            <li><Link to="/about" className="text-gray-400 hover:text-white">About</Link></li>
            <li><a href="#how-it-works" className="text-gray-400 hover:text-white">How It Works</a></li>
            <li><Link to="/careers" className="text-gray-400 hover:text-white">Careers</Link></li>
            <li><Link to="/blog" className="text-gray-400 hover:text-white">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Legal</h4>
          <ul>
            <li><Link to="/terms" className="text-gray-400 hover:text-white">Terms of Service</Link></li>
            <li><Link to="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Ready to make an impact?</h4>
          <Link to="/marketplace" className="bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700">Explore Marketplace</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

