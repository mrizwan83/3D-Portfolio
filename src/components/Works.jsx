import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github, livelink } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  live_demo_link,
  test_report_link
}) => {
  return (
    <Tilt
      options={{
        max: 45,
        scale: 1,
        speed: 450,
      }}
      className='sm:w-[360px] w-full'
    >
      <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)} className='w-full green-pink-gradient p-[1px] rounded-2xl shadow-card'>
        <div className="bg-tertiary p-5 rounded-2xl" >
          <div className='relative w-full h-[230px] '>
            <img
              src={image}
              alt='project_image'
              className='w-full h-full object-cover rounded-2xl'
            />

            <div className='absolute inset-0 flex justify-between m-3 card-img-hover'>
              {live_demo_link && (
                <div
                  onClick={() => window.open(live_demo_link, "_blank")}
                  className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer'
                >
                  <img
                    src={livelink}
                    alt='live website link'
                    className='w-1/2 h-1/2 object-contain'
                  />
                </div>
              )}
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                className='black-gradient w-10 h-10 ml-auto rounded-full flex justify-center items-center cursor-pointer'
              >
                <img
                  src={github}
                  alt='source code'
                  className='w-1/2 h-1/2 object-contain'
                />
              </div>
            </div>
          </div>

          <div className='mt-5'>
            <h3 className='text-white font-bold text-[24px]'>{name}</h3>
            <p className='mt-2 text-slate-400 text-[14px]'>{description}</p>
          </div>

          <div className='mt-4 flex flex-wrap gap-2'>
            {tags.map((tag) => (
              <p
                key={`${name}-${tag.name}`}
                className={`text-[14px] ${tag.color}`}
              >
                #{tag.name}
              </p>
            ))}
          </div>

          {test_report_link && (
            <a
              href={test_report_link}
              target='_blank'
              rel='noreferrer'
              aria-label={`See the test results for ${name}`}
              className='mt-4 inline-block text-white text-[14px] underline underline-offset-4'
            >
              See the test results
            </a>
          )}
        </div>
      </motion.div>
    </Tilt>

  );
};

const Works = () => {
  return (
    <section>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} `}>My work</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Full-stack projects I've built on my own and with a team. Each card links to the code, the live site and the latest automated test results, with recordings.
        </motion.p>
      </div>

      <div className='mt-20 flex flex-wrap gap-7'>
        {projects && projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default SectionWrapper(Works, "");