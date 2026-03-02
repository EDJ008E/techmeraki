import { motion } from 'framer-motion';
import { Calendar, Users, MapPin, Trophy } from 'lucide-react';
import { BackgroundEffect } from '../components/BackgroundEffect';
import { useState, useEffect } from 'react';

function FlipCard({ value, label }: { value: number; label: string }) {
  return (
    <div className="relative perspective-1000">
      <motion.div
        key={value}
        initial={{ rotateX: 0 }}
        animate={{ rotateX: 360 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="bg-black p-4 rounded-lg border border-[#00ff47]/20 transform-style-3d"
      >
        <div className="relative z-10">
          <span className="block text-3xl font-bold text-white">{value}</span>
          <span className="text-sm text-white">{label}</span>
        </div>
        <div className="absolute inset-0 bg-[#00ff47]/5 rounded-lg transform-gpu rotate-x-180" />
      </motion.div>
    </div>
  );
}

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const eventDate = new Date("2025-03-20T10:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <>
      <BackgroundEffect />
      <div className="relative z-10">
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="pt-24 pb-4 px-4"
        ></motion.header>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center py-8"
        >
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-2xl mb-8"
          >
            <h2 className="text-2xl md:text-3xl mb-4">
              PSNA College of Engineering and Technology
            </h2>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            TECH MERAKI 3.O
          </motion.h1>

          <motion.div variants={itemVariants} className="text-xl md:text-2xl">
            <h2 className="text-2xl md:text-3xl mb-2">Department of</h2>
            <h2 className="text-2xl md:text-3xl mb-2">
              ARTIFICIAL INTELLIGENCE & DATA SCIENCE
            </h2>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 grid grid-cols-4 gap-4 max-w-2xl mx-auto"
          >
            <FlipCard value={0} label="Days" />
            <FlipCard value={0} label="Hours" />
            <FlipCard value={0} label="Minutes" />
            <FlipCard value={0} label="Seconds" />
          </motion.div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="relative group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative overflow-hidden rounded-lg">
                <a
                  href="/images/poster final for sure.png"
                  download="TechMeraki Invitation.png"
                >
                  <img
                    src="/images/poster final for sure.png"
                    alt="Techmeraki Event"
                    className="rounded-lg shadow-2xl transform transition-transform duration-500 cursor-pointer"
                  />
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.h2
                variants={itemVariants}
                className="text-3xl font-bold mb-6"
              >
                About Techmeraki
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className="text-lg leading-relaxed text-center"
              >
                Welcome to TECH MERAKI 3.0 <br></br> A State-level symposium
                organized by the Department of Artificial Intelligence and Data
                Science, PSNA College of Engineering and Technology. This event
                is all about innovation, creativity, and teamwork. Join the
                brightest minds from different colleges as they compete, create,
                and collaborate in exciting technical competitions, fun
                non-technical challenges, and Inspiring Guest talks. TECH MERAKI
                3.O is more than just a symposium <br></br>
                it’s a chance to learn, explore new ideas, and make an impact!
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="grid grid-cols-2 gap-4 mt-8"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-black text-white p-4 rounded-lg"
                >
                  <Calendar className="mb-2" size={24} />
                  <h3 className="font-semibold">Date</h3>
                  <p>March 20, 2025</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-black text-white p-4 rounded-lg"
                >
                  <MapPin className="mb-2" size={24} />
                  <h3 className="font-semibold">Venue</h3>
                  <p>SRL Auditorium, PSNACET</p>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <motion.h2 className="text-3xl font-bold text-center mb-12">
              Event Highlights
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Users size={24} className="text-#2A67C0" />,
                  title: "Students",
                  description: "200+ Participants",
                },
                {
                  icon: <Trophy size={24} className="text-#2A67C0" />,
                  title: "Events",
                  description: "5+ Events",
                },
                {
                  icon: <Trophy size={24} className="text-#2A67C0" />,
                  title: "Prizes",
                  description: "Exciting prizes",
                },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 50, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-black text-white rounded-xl p-8"
                >
                  <div className="bg-black/30 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p>{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export { Home }