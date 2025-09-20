import React from 'react';

const OurClient = () => {
  return (
    <div className="bg-black text-white transition-colors duration-500">
      <section
        id="testimonials"
        className="scroll-mt-28 py-16 px-6 lg:px-20 text-center"
      >
        {/* Section Heading */}
        <h2 className="text-4xl font-extrabold tracking-wide">
          What My{" "}
          <span className="bg-gradient-to-r from-orange-500 to-pink-500 text-transparent bg-clip-text">
            Clients Say
          </span>
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Hear from some of my amazing clients I’ve had the privilege to work with.
        </p>

        {/* Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              name: "Robert J.",
              role: "CEO at Acme",
              img: "/images/client1.okuyg",
              review:
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
            },
            {
              name: "Janica Z.",
              role: "Product Designer",
              img: "/images/client2.jpg",
              review:
                "Amazing work! Delivered on time and exceeded expectations. Highly recommend working with him.",
            },
            {
              name: "Justin B.",
              role: "Entrepreneur",
              img: "/images/client3.jpg",
              review:
                "Professional, creative, and always communicative. My go-to developer for future projects.",
            },
          ].map((client, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl 
              p-6 text-left shadow-lg hover:scale-105 transition-transform duration-300"
            >
              {/* Top (Stars + Quote) */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex text-orange-500">
                  {"★★★★★".split("").map((star, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <span className="text-4xl text-orange-500">❝</span>
              </div>

              {/* Review */}
              <p className="text-gray-300 text-sm">{client.review}</p>

              {/* Client Info */}
              <div className="mt-6 flex items-center gap-4">
                <img
                  src={client.img}
                  alt={client.name}
                  className="w-12 h-12 rounded-full border-2 border-orange-500"
                />
                <div>
                  <h4 className="text-white font-semibold">{client.name}</h4>
                  <p className="text-gray-400 text-xs">{client.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default OurClient;
