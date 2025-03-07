import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Navbar = () => {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out" });
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full py-4 px-6 md:px-12 lg:px-20 bg-transparent absolute z-10">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" className="text-2xl font-bold text-white" data-aos="fade-down">
          Coffeto
        </a>
        
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </button>
        
        <nav
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex space-x-8 absolute md:relative top-16 md:top-0 left-0 w-full md:w-auto bg-black md:bg-transparent p-4 md:p-0`}
          data-aos="fade-down"
        >
          <a href="/" className="block md:inline text-white hover:text-amber-200 transition-colors py-2 md:py-0">
            Home
          </a>
          <a href="#" className="block md:inline text-white hover:text-amber-200 transition-colors py-2 md:py-0">
            Menu
          </a>
          <a href="#" className="block md:inline text-white hover:text-amber-200 transition-colors py-2 md:py-0">
            About
          </a>
          <a href="#" className="block md:inline text-white hover:text-amber-200 transition-colors py-2 md:py-0">
            Shop
          </a>
          <a href="/contact" className="block md:inline text-white hover:text-amber-200 transition-colors py-2 md:py-0">
            Contact
          </a>
        </nav>
        
        <div className="flex items-center space-x-4" data-aos="fade-left">
          <button className="text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
          <button className="text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
