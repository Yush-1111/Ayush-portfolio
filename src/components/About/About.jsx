import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/profile1.jpeg';

const About = () => {
  return (
    <section
      id="about"
      className="py-10 px-[6vw] md:px-[10vw] lg:px-[18vw] font-sans mt-20 md:mt-28"
    >
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-10">
        
        {/* LEFT SIDE */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-2 leading-tight">
            Ayush Fareliya.
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mt-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>

            <ReactTypingEffect
              text={[
                'Fullstack Developer',
                'App Developer',
                'UI/UX Designer',
                'Coder',
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={300}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>

          <p className="text-base sm:text-lg md:text-lg text-gray-300 mt-6 leading-relaxed">
            I am a passionate full-stack developer focused on building clean,
            scalable and modern applications. Proficient in MERN stack and other
            advanced technologies, I aim to deliver smooth user experiences and
            optimized solutions.
          </p>

          {/* BUTTON */}
          <a
            href="https://drive.google.com/file/d/1qTAEtbb1issH4rOGAMkapqqo816lLIDO/view?usp=drivesdk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-8 text-lg font-bold
            transition duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 8px #8245ec, 0 0 20px #8245ec',
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[26rem] md:h-[26rem] rounded-full flex items-center justify-center"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1200}
            scale={1.05}
            transitionSpeed={1500}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="AYUSH FARELIYA"
              className="rounded-full w-full h-full object-cover shadow-[0_10px_30px_rgba(130,69,236,0.4)] border-4 border-[#8245ec]"
            />
          </Tilt>
        </div>

      </div>
    </section>
  );
};

export default About;
