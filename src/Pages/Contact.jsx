import React from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="bg-[#f5ebe0] min-h-screen flex flex-col items-center p-6">
      <h1
        className="text-4xl font-bold text-brown-800 mt-10"
        data-aos="fade-down"
      >
        Contact Us
      </h1>
      <p className="text-gray-600 mt-2" data-aos="fade-up">
        We'd love to hear from you! Fill out the form below and we’ll get back to you soon.
      </p>
      <div className="w-full max-w-lg bg-white p-6 rounded-2xl shadow-lg mt-6" data-aos="zoom-in">
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:border-brown-600"
            data-aos="fade-right"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:border-brown-600"
            data-aos="fade-left"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:border-brown-600"
            data-aos="fade-up"
          ></textarea>
          <button
            type="submit"
            className="bg-brown-700 text-white py-3 rounded-lg font-semibold hover:bg-brown-800 transition"
            data-aos="zoom-in"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
