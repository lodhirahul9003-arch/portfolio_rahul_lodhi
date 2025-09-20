import React from 'react';

const MySkill = () => {
  return (
    <div className="bg-black text-white">
      <section
        id="skills"
        className="scroll-mt-28 py-16 px-6 lg:px-20 text-center"
      >
        {/* Section Heading */}
        <h2 className="text-4xl font-extrabold tracking-wide">
          My Work{" "}
          <span className="bg-gradient-to-r from-orange-500 to-pink-500 text-transparent bg-clip-text">
            Skills
          </span>
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          A blend of creativity and technical expertise, these are the tools and
          technologies I use to bring ideas to life.
        </p>

        {/* Skills Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
        
  { name: "Figma", value: 99, icon: "https://img.icons8.com/color/48/figma--v1.png" },
  { name: "WordPress", value: 99, icon: "https://img.icons8.com/color/48/wordpress.png" },
  { name: "Web Development", value: 95, icon: "https://img.icons8.com/color/48/source-code.png" },
  { name: "Web Design", value: 97, icon: "https://img.icons8.com/color/48/web-design.png" },
  { name: "Sketch", value: 93, icon: "https://img.icons8.com/color/48/web-design.png" },
  { name: "Xd", value: 99, icon: "https://img.icons8.com/color/48/adobe-xd.png" },
  { name: "Video Editing", value: 94, icon: "https://img.icons8.com/color/48/video-editing.png" },
  { name: "Mobile App", value: 90, icon: "https://img.icons8.com/color/48/android-os.png" },


          ].map((skill, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-lg border border-white/10 
              rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform duration-300"
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <img src={skill.icon} alt={skill.name} className="w-12 h-12" />
              </div>
              {/* Skill Name */}
              <h3 className="text-lg font-semibold text-white">{skill.name}</h3>

              {/* Progress Bar */}
              <div className="w-full bg-gray-800 rounded-full h-3 mt-4 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 transition-all duration-700"
                  style={{ width: `${skill.value}%` }}
                ></div>
              </div>

              {/* Percentage */}
              <p className="mt-2 text-sm font-semibold text-gray-300">
                {skill.value}%
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MySkill;
