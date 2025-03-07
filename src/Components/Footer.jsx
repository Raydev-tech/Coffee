import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <footer className="bg-[#2c1810] text-white py-12 px-6 md:px-12 lg:px-20 has-footer">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div data-aos="fade-up">
            <h3 className="text-xl font-bold mb-4">Coffeto</h3>
            <p className="text-gray-400 mb-4">
              Serving the richest coffee in town since 2010. Quality beans, expert baristas, and a cozy atmosphere.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About Us", "Menu", "Shop", "Contact"].map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="400">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>123 Coffee Street, Brewville</li>
              <li>+1 (555) 123-4567</li>
              <li>info@coffeto.com</li>
              <li>Mon-Fri: 7am - 8pm</li>
              <li>Sat-Sun: 8am - 9pm</li>
            </ul>
          </div>
          <div data-aos="fade-up" data-aos-delay="600">
            <h3 className="text-lg font-semibold mb-4">Instagram</h3>
            <div className="grid grid-cols-3 gap-2">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="aspect-square relative">
                  <img
                    src="https://i.pinimg.com/236x/c6/b7/23/c6b723422be6506552e5e3d66a5a6d04.jpg"
                    alt="Instagram post"
                    className="object-cover w-full h-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-800 text-center text-gray-400 text-sm" data-aos="fade-up" data-aos-delay="800">
          <p>&copy; {new Date().getFullYear()} Coffeto. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
