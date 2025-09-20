import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-black text-white min-h-screen flex flex-col items-center justify-center px-6 py-16 transition-colors duration-500"
    >
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
          Get In Touch
        </h2>
        <p className="mt-3 text-gray-400">
          Feel free to reach out to me for collaborations or just a friendly hello 👋
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 w-full max-w-5xl">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl shadow border border-white/10">
            <Phone className="text-pink-500" size={28} />
            <div>
              <h4 className="font-semibold">Phone</h4>
              <p className="text-gray-300">+91 7692937264</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl shadow border border-white/10">
            <Mail className="text-orange-500" size={28} />
            <div>
              <h4 className="font-semibold">Email</h4>
              <p className="text-gray-300">lodhirahul7002@email.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-white/5 rounded-xl shadow border border-white/10">
            <MapPin className="text-pink-500" size={28} />
            <div>
              <h4 className="font-semibold">Location</h4>
              <p className="text-gray-300">Bhopal, India</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white/5 p-8 rounded-2xl shadow space-y-6 border border-white/10">
          <div>
            <label className="block text-sm font-medium mb-1">Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-black text-white focus:ring-2 focus:ring-pink-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Your Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-black text-white focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              rows="4"
              placeholder="Write your message..."
              className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-black text-white focus:ring-2 focus:ring-pink-500 outline-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-orange-500 text-white py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition-transform"
          >
            <Send size={20} /> Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
