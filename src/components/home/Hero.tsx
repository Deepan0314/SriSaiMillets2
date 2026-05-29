import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";

import { ChevronDown } from "lucide-react";
import { MagneticButton } from "../shared/MagneticButton";
import { GrainParticles } from "../shared/GrainParticles";

import Bowl from "../../assets/bowl.png";
import feather from "../../assets/feather.png";
import { Link } from "react-router-dom";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = {
    damping: 25,
    stiffness: 150,
  };

  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;

    const x = (clientX / innerWidth - 0.5) * 2;
    const y = (clientY / innerHeight - 0.5) * 2;

    mouseX.set(x);
    mouseY.set(y);
  };

  const titleWords = "Healthy Traditions.".split(" ");
  const subtitleWords = "Naturally Grown.".split(" ");

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      bg-cream
      px-4
      "
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,250,246,0.8)_0%,rgba(248,246,241,1)_100%)]" />

      {/* Blob 1 */}
      <motion.div
        style={{
          x: useTransform(mouseXSpring, [-1, 1], [-30, 30]),
          y: useTransform(mouseYSpring, [-1, 1], [-30, 30]),
        }}
        className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-primary/5 rounded-full blur-3xl"
      />

      {/* Blob 2 */}
      <motion.div
        style={{
          x: useTransform(mouseXSpring, [-1, 1], [30, -30]),
          y: useTransform(mouseYSpring, [-1, 1], [30, -30]),
        }}
        className="absolute bottom-1/4 right-1/4 w-72 md:w-[30rem] h-72 md:h-[30rem] bg-secondary/5 rounded-full blur-3xl"
      />

      {/* Rotating Bowl */}
      <motion.div
        initial={{
          scale: 0,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 0.8,
         
        }}
        transition={{
          scale: {
            duration: 2,
            ease: [0.34, 1.56, 0.64, 1],
          },
          opacity: {
            duration: 2,
          },
          rotateX: {
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          },
        }}
        className="absolute inset-0 flex items-center justify-center z-0"
      >
        <img
          src={Bowl}
          alt="Bowl"
          className="
          w-[180px]
          sm:w-[240px]
          md:w-[320px]
          lg:w-[420px]
          h-auto
          object-contain
          "
        />
      </motion.div>

      {/* Left feather */}
      <motion.div
        className="absolute left-0 top-[55%] z-0"
        initial={{
          x: -100,
          opacity: 0,
          scale: 0,
        }}
        animate={{
          x: 0,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
          delay: 0.3,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          src={feather}
          alt="feather"
          className="
          
          w-[0px]
          sm:w-[220px]
          lg:w-[220px]
          h-auto
          rotate-45
          "
        />
      </motion.div>

      {/* Right feather */}
      <motion.div
        className="absolute bottom-0 right-0 top-[58%] z-0"
        initial={{
          scale: 0,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        transition={{
          duration: 1.2,
          delay: 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <img
          src={feather}
          alt="feather"
          className="
          w-[0px]
          sm:w-[160px]
          lg:w-[220px]
          h-auto
          [transform:rotateX(45deg)]
          "
        />
      </motion.div>

      <GrainParticles count={40} />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="
        relative
        z-10
        text-center
        max-w-5xl
        h-[600px]
        mx-auto
        mt-4
        pt-20
       
        "
      >
       {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="inline-flex items-center gap-3 mb-16 "
        >
          <span>✦</span>

          <span className="font-semibold uppercase tracking-[0.2em] text-primary text-xs md:text-sm">
            Farm to Table
          </span>

          <span>✦</span>
        </motion.div>
*/}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6 flex flex-wrap justify-center gap-3 ">
          <div className="overflow-hidden">
           
              <motion.span
                
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: .8,
                  delay: .4 + 1 * .1,
                }}
                className="inline-block  ml-10 mb-2 mt-6 font-extrabold text-primary"
              >
               Healthy Traditions.
              </motion.span>
            
          </div>

          <div className="overflow-hidden">
            {subtitleWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: .8,
                  delay: .6 + i * .1,
                }}
                className="inline-block mr-3  italic text-secondary font-extrabold"
              >
                {word}
              </motion.span>
            ))}
          </div>
        </h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: .9,
          }}
          className="
          absolute
          top-[55%]
          left-[2%]
          md:top-[55%]
          md:left-[20%]
          text-base
          sm:text-lg
          md:text-xl
          max-w-2xl
          mx-auto
          mb-2
          md:mb-10
          text-black
          "
        >
          Pure organic millet products crafted for healthier living.
          Rediscover ancient grains that nourish both you and the earth.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.1,
          }}
          className="
          absolute
          top-[72%]
          left-[28%]
          md:top-[77%]
          md:left-[32%]
          center
          flex
          flex-col
          sm:flex-row
          items-center
          justify-center
          gap-4
          
          md:mt-6
          
          "
        >
          <MagneticButton variant="primary">
            <Link to="/products"> Shop Now </Link>
          </MagneticButton>

          <MagneticButton variant="ghost">
           <Link to="/products"> Explore Products </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
      >
        <ChevronDown />
      </motion.div>
    </section>
  );
}