import React from "react";
import d from "../src/assets/d.jpg"; // (unused, can be removed if not needed)
import profile from "../src/assets/profile.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="relative bg-[#0a0a1a] text-white py-24 px-6 lg:px-10"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Profile Image */}
        <div className="relative flex justify-center lg:justify-start">
          <div className="relative w-72 h-72 rounded-full border-4 border-orange-500 overflow-hidden shadow-xl">
            <img
              src={profile}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Decorative Circles */}
          <div className="absolute -top-6 -left-6 w-16 h-16 bg-orange-500 rounded-full"></div>
          <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-yellow-400 rounded-full"></div>
        </div>

        {/* Content */}
        <div className="space-y-9">
          {/* Small Title */}
          <h2 className="inline-block px-6 py-1 bg-gradient-to-r from-orange-500 to-pink-500 
            rounded-full text-2xl lg:text-3xl font-bold tracking-wide shadow-lg text-white">
            About Me
          </h2>

          {/* Main Heading */}
          <h2 className="text-xl lg:text-4xl font-extrabold leading-snug">
            Get a website that will make a <br />
            <span className="text-orange-400">lasting impression</span> on your
            audience!!!
          </h2>

          {/* Description */}
          <p className="text-gray-300 leading-relaxed max-w-xl">
            I’m <span className="font-semibold text-white">Rahul Lodhi</span>, a
            passionate full-stack developer who builds beautiful, functional, and
            scalable websites. With a strong eye for design and a love for clean
            code, I create digital experiences that connect with users.
          </p>

          {/* Info Box */}
          <div className="bg-[#1c1c2b] rounded-2xl p-3 grid sm:grid-cols-2 gap-6">
            <div>
              <p className="text-sm text-gray-400">Name:</p>
              <p className="font-semibold">Rahul Lodhi</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Phone:</p>
              <p className="font-semibold">+91 7692937264</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Email:</p>
              <p className="font-semibold">Lodhirahul7002@Gmail.com</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">LinkedIn:</p>
              <a
                target="_blank"
                rel="noreferrer"
                href="https://www.linkedin.com/in/rahul-lodhi-2b2700230/"
                className="text-orange-400 hover:underline"
              >
                /in/rahul-lodhi-2b2700230/
              </a>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button onClick={() => {"/contact"}} className="px-6 py-3 bg-orange-500 text-white rounded-full font-semibold shadow-md hover:bg-orange-600 transition-all">
              Contact Me
            </button>
            <a
              target="_blank"
              rel="noreferrer"
              href="https://drive.google.com/file/d/1DJc7UrhsTAVOEtmXvu89so9MA9F_2ftu/view?usp=sharing"
              className="px-6 py-3 border-2 border-orange-500 rounded-full font-semibold text-orange-400 hover:bg-orange-500 hover:text-white transition-all inline-block"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
