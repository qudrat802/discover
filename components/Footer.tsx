import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-baloch-teal mb-4">Explore Balochistan</h3>
            <p className="text-gray-400 text-sm">
              Discover the hidden treasures of Pakistan. From the majestic mountains of Ziarat to the golden coasts of Gwadar.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#hero" className="hover:text-baloch-sand">Home</a></li>
              <li><a href="#destinations" className="hover:text-baloch-sand">Destinations</a></li>
              <li><a href="#culture" className="hover:text-baloch-sand">Culture</a></li>
              <li><a href="#tips" className="hover:text-baloch-sand">Travel Tips</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">Contact Us</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: info@explorebalochistan.pk</li>
              <li>Phone: +92 81 1234567</li>
              <li>Quetta, Balochistan, Pakistan</li>
              <li className="flex space-x-4 mt-4">
                <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-white">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Explore Balochistan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
