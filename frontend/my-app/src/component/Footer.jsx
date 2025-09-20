import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className="relative bg-[#080818] text-gray-300 pt-16 pb-10">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

    {/* Brand / About */}
    <div>
      <h2 className="text-2xl font-extrabold mb-3">
        <span className="bg-gradient-to-r from-orange-500 to-pink-500 text-transparent bg-clip-text">
          Rahul Lodhi
        </span>
      </h2>
      <p className="text-sm leading-relaxed text-gray-400">
        A passionate full-stack developer crafting modern, scalable & user-friendly digital solutions.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-4 relative after:content-[''] after:block after:w-12 after:h-1 after:mt-2 after:bg-gradient-to-r from-orange-500 to-pink-500 rounded-full">
        Quick Links
      </h3>
      <ul className="space-y-2">
        {["Home", "About", "Services", "Portfolio", "Contact"].map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="hover:text-orange-500 transition-colors duration-200"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Services */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-4 relative after:content-[''] after:block after:w-12 after:h-1 after:mt-2 after:bg-gradient-to-r from-orange-500 to-pink-500 rounded-full">
        Services
      </h3>
      <ul className="space-y-2">
        <li className="hover:text-pink-500 transition">UI/UX Design</li>
        <li className="hover:text-pink-500 transition">Web Development</li>
        <li className="hover:text-pink-500 transition">App Development</li>
        <li className="hover:text-pink-500 transition">Video Editing</li>
      </ul>
    </div>

    {/* Contact & Social */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-4 relative after:content-[''] after:block after:w-12 after:h-1 after:mt-2 after:bg-gradient-to-r from-orange-500 to-pink-500 rounded-full">
        Contact
      </h3>
      <p className="text-sm">📍 Bhopal, India</p>
      <p className="text-sm">📧 Lodhirahul7002@Gmail.com</p>
      <p className="text-sm">📞 +91 76929 37264 </p>

      {/* Social Icons */}
      <div className="flex gap-4 mt-4">
        {["in", "GH", "🐦"].map((icon, i) => (
          <a
            key={i}
            href="#"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-gradient-to-r from-orange-500 to-pink-500 text-white transition-all duration-300 shadow-md"
          >
            {icon}
          </a>
        ))}
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="mt-12 border-t border-white/10 pt-6 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} Rahul Lodhi. All Rights Reserved.
  </div>

  {/* Back to Top Button */}
  <button
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    className="absolute right-6 bottom-6 w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg hover:scale-110 transition-transform duration-300"
  >
    ↑
  </button>
</footer>

    </div>
  )
}

export default Footer
