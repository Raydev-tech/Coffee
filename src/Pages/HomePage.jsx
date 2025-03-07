import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Star, ChevronRight } from "lucide-react";

const Homepage = () => {
  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out" });
  }, []);

  return (
    <>
      <section className="relative h-[600px] flex items-center">
        <div className="absolute inset-0 z-0 w-full h-full">
          <img
            src="https://i.pinimg.com/236x/d6/a7/2e/d6a72ecf7351c3145b35bf7f021597c7.jpg"
            alt="Coffee background"
            className="object-cover w-full h-full brightness-50"
          />
        </div>
        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-1" data-aos="fade-up">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              We serve the richest coffee in town
            </h1>
            <button className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-8 rounded-full transition-colors">
              Order Now
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Best Quality", text: "We source the finest coffee beans from around the world.", icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
              { title: "Fast Delivery", text: "Hot coffee delivered to your doorstep in minutes.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
              { title: "Easy Payment", text: "Multiple payment options for your convenience.", icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" }
            ].map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center" data-aos="fade-up" data-aos-delay={index * 200}>
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-amber-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
        <div className="container mx-auto" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-center mb-12">Our Popular Coffee</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              { name: "Espresso", price: "$4.99", image: "https://i.pinimg.com/236x/6a/86/c3/6a86c387495a30851e5843a582c7b6f2.jpg" },
              { name: "Cappuccino", price: "$5.99", image: "https://i.pinimg.com/236x/d6/a7/2e/d6a72ecf7351c3145b35bf7f021597c7.jpg" },
              { name: "Latte", price: "$5.49", image: "https://i.pinimg.com/236x/58/19/66/581966af7894ffe7a5e23aa118afbc44.jpg" },
              { name: "Mocha", price: "$6.49", image: "https://i.pinimg.com/236x/f1/4e/70/f14e7007806beed9f34ff9cf733e5e52.jpg" },
            ].map((coffee, index) => (
              <div
                key={index}
                className="bg-[#f8f5f2] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                data-aos="fade-up" data-aos-delay={index * 200}
              >
                <div className="h-48 relative">
                  <img src={coffee.image} alt={coffee.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">{coffee.name}</h3>
                    <span className="text-amber-600 font-medium">{coffee.price}</span>
                  </div>
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-sm text-gray-500 ml-1">(24)</span>
                  </div>
                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 rounded transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-6 md:px-12 lg:px-20">
        <div className="container mx-auto" data-aos="fade-up">
          <h2 className="text-3xl font-bold text-center mb-12">Our Special Coffee</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[ 
              { name: "Americano", price: "$4.49", image: "https://i.pinimg.com/236x/cb/48/db/cb48db04009801523739569e0f33cfc3.jpg" },
              { name: "Macchiato", price: "$5.29", image: "https://i.pinimg.com/236x/ff/fb/f2/fffbf2ff6caf46fdea4bdf3ca57020da.jpg" },
              { name: "Cold Brew", price: "$5.99", image: "https://i.pinimg.com/236x/18/da/2f/18da2fad7461d22ec47f3a8d7da6e7b3.jpg" },
              { name: "Affogato", price: "$6.99", image: "https://i.pinimg.com/236x/65/0b/e0/650be0fa45b4bb413a9b63aab0f2a335.jpg" },
            ].map((coffee, index) => (
              <div
                key={index}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                data-aos="fade-up" data-aos-delay={index * 200}
              >
                <div className="h-48 relative">
                  <img src={coffee.image} alt={coffee.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">{coffee.name}</h3>
                    <span className="text-amber-600 font-medium">{coffee.price}</span>
                  </div>
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-sm text-gray-500 ml-1">(24)</span>
                  </div>
                  <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 rounded transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-[#2c1810] text-white relative bg-cover bg-center" style={{ backgroundImage: "url('https://i.pinimg.com/236x/2e/b2/19/2eb21909f7b269089ffb9cdfb0dc5887.jpg')" }} data-aos="fade-up">
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-3xl font-bold mb-6">Check out our best coffee beans</h2>
          <button className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-8 rounded-full transition-colors inline-flex items-center">
            Shop Now
            <ChevronRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </section>
      <section className="py-16 px-6 md:px-12 lg:px-20 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12" data-aos="fade-up">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "John Doe",
              role: "Coffee Enthusiast",
              text: "The best coffee I've ever had! Their espresso is simply amazing and the service is top-notch.",
              avatar: "https://i.pinimg.com/236x/af/1a/b3/af1ab39602cbec3e92dfcb2b272c64d0.jpg?height=100&width=100",
            },
            {
              name: "Jane Smith",
              role: "Regular Customer",
              text: "I start every morning with their cappuccino. The quality is consistent and the taste is perfect every time.",
              avatar: "https://i.pinimg.com/474x/61/97/fa/6197faea9b2db7c2cb4ab0daacd32144.jpg?height=100&width=100",
            },
            {
              name: "Mike Johnson",
              role: "Food Blogger",
              text: "As someone who reviews coffee shops professionally, I can say this place stands out for its quality and atmosphere.",
              avatar: "https://i.pinimg.com/236x/18/eb/75/18eb7547b5ba4a2778cff53fab26677e.jpg?height=100&width=100",
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#f8f5f2] p-6 rounded-lg"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-700">{testimonial.text}</p>
              <div className="flex mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-[#f8f5f2]">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6" data-aos="fade-up">
          Join our newsletter
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8" data-aos="fade-up" data-aos-delay="200">
          Subscribe to our newsletter and get 10% off your first purchase plus updates on new arrivals and special
          offers.
        </p>
        <form className="max-w-md mx-auto flex" data-aos="fade-up" data-aos-delay="400">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-grow px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-600"
            required
          />
          <button
            type="submit"
            className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-6 py-3 rounded-r-lg transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
    </>
  );
};

export default Homepage;
