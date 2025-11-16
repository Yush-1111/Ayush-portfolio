// src/components/Skills/Skills.jsx
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => (
  <section
    id="skills"
    className="py-20 px-[6vw] md:px-[8vw] lg:px-[18vw] font-sans bg-skills-gradient clip-path-custom"
  >
    {/* Section Title */}
    <div className="text-center mb-14">
      <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-wide">
        SKILLS
      </h2>
      <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-3 rounded-full"></div>

      <p className="text-gray-400 mt-4 text-base sm:text-lg font-medium max-w-2xl mx-auto">
        A collection of my technical skills and expertise honed through
        hands-on projects and real-world experience.
      </p>
    </div>

    {/* Skill Categories */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:gap-14">
      {SkillsInfo.map((category) => (
        <Tilt
          key={category.title}
          tiltMaxAngleX={15}
          tiltMaxAngleY={15}
          perspective={1200}
          scale={1.03}
          transitionSpeed={1500}
          gyroscope={true}
          className="w-full"
        >
          <div
            className="bg-[#0c0c0f]/80 backdrop-blur-xl border border-white/10 
            rounded-3xl px-8 py-10 shadow-[0_0_25px_rgba(130,69,236,0.3)]
            hover:shadow-[0_0_40px_rgba(130,69,236,0.5)] transition-shadow duration-500"
          >
            {/* Category Title */}
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-200 mb-6 text-center">
              {category.title}
            </h3>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-2 
                  bg-white/5 border border-white/10 rounded-2xl py-3 px-2
                  hover:bg-white/10 transition duration-300"
                >
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="w-8 h-8 md:w-10 md:h-10"
                  />
                  <span className="text-gray-300 text-xs sm:text-sm">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Tilt>
      ))}
    </div>
  </section>
);

export default Skills;
