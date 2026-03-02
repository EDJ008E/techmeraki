import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export function Events() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredEvents = [
    {
      title: "Niral Thiruvizha Winner ",
      image: "/images/winners/niral thiruvizha winner.jpg",
      description: "Niral Thiruvizha "
    },
    {
      title: "AGventures",
      image: "/images/winners/sih 1.jpg",
      description: "Smart India Hackathon"
    },
    {
      title: "Techo Trace",
      image: "/images/winners/sih team 2.jpg",
      description: "Smart India Hackathon"
    },
    {
      title: "Savy Souls",
      image: "/images/winners/savvysouls.JPG",
      description: "Entrepreneurship Development and Innovation Institute"
    },
    {
      title: "TechCrusaderz",
      image: "/images/winners/IITM.jpg",
      description: "IITM"
    },
    {
      title: "Techno Celestials",
      image: "/images/winners/Screenshot_20250311_125832_LinkedIn.jpg",
      description: "Ideathon"
    },
    {
      title: "Cipher Craft",
      image: "/images/winners/Code o clock.jpg",
      description: "Code o clock"
    },
    {
      title: "Binfinity",
      image: "/images/winners/Visai.jpg",
      description: "Visai"
    },
    {
      title: "Techno Celestials",
      image: "/images/winners/Screenshot_20250311_125511_LinkedIn.jpg",
      description: "Ideanova"
    },
    {
      title: "InnoWizards",
      image: "/images/winners/V-medithon.jpg",
      description: "V-Medithon"
    },
    {
      title: "Fussion Freezers",
      image: "/images/winners/ajay.jpg",
      description: "Theerkathon"
    },
    {
      title: "Hydroview",
      image: "/images/winners/abcd.jpg",
      description: "Theerkathon"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredEvents.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredEvents.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredEvents.length) % featuredEvents.length);
  };

  const events = [
    {
      title: "Paper Presentation",
      date: "March 20, 2025",
      location: "SRL Auditorium",
      time: "11:00 AM ",
      category: "Technical",
      image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Join us for insightful discussions, networking opportunities, and industry-leading speakers.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "Each team must have 2 members.",
        "Use a professional template for the PPT, including diagrammatic representations.",
        "On the first slide, mention your name, team name, and idea title.",
        "Send the PPT to this email ID: techmeraki03@gmail.com ",
        "The idea presentation allocated on 7 minutes, followed by a 3-minutes Q&A session."
      ],
    },
    {
      title: "Reverse Gear",
      date: "March 20, 2025",
      location: "ATHENAEUM BLOCK",
      time: "11:00 AM",
      category: "Technical",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Engage in exciting discussions, workshops, and outdoor activities with tech enthusiasts.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "3 rounds testing coding, logic, and problem-solving.",
        "No mobile phones; common internet provided in later rounds.",
        "Laptops required for Rounds 2 & 3; any programming language allowed.",
        "Fair play only—plagiarism leads to disqualification.",
        "Strict adherence to time limits."
      ],
    },
    {
      title: "Kahoot Quiz",
      date: "March 20, 2025",
      location: "ATHENAEUM BLOCK",
      time: "11:00 AM",
      category: "Technical",
      image: "https://images.unsplash.com/photo-1606326608690-4e0281b1e588?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Test your knowledge and compete with fellow participants in this exciting quiz competition.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "Each team must have 2 members.",
        "Mobile phones/Laptop are allowed.",
        "Teams must follow time limits for each round strictly.",
        "In case of a tie, a special tie-breaker round will be conducted.",
      ],
    },
    {
      title: "Spotify",
      date: "March 20, 2025",
      location: "ATHENAEUM BLOCK",
      time: "12:00 PM",
      category: "Non-Technical",
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Experience live performances, music, and interactive sessions by talented artists.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "A team should contain 2 members",
        "Mobile phones are restricted",
        "Time limit is followed for each round",
        "In case of a tie, a special tie-breaker round will be conducted",
      ],
    },
    {
      title: "Rapid Memory Test",
      date: "March 20, 2025",
      location: "ATHENAEUM BLOCK",
      time: "12:00 PM",
      category: "Non-Technical",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Showcase your creativity and marketing skills in this innovative advertising competition.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "Each team has 2 members.",
        "No mobile phones or external help allowed.",
        "Accuracy and speed determine advancement; ties lead to a tiebreaker. ",
        "Fair play only—plagiarism leads to disqualification.",
      ],
    },
    {
      title: "5 Second Rule",
      date: "March 20, 2025",
      location: "ATHENAEUM BLOCK",
      time: "12:00 PM",
      category: "Non-Technical",
      image: "https://images.unsplash.com/photo-1508962914676-134849a727f0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Think fast and speak faster in this exciting quick-thinking challenge.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "Single-player competition",
        "Complete tasks within 5 seconds (unless specified)",
        "Rounds may include many small tasks.",
        "Scoring based on correct answers; tiebreakers if needed.",
      ],
    },
    {
      title: "Photography",
      date: "March 20, 2025",
      location: "ATHENAEUM BLOCK",
      time: "12:00 PM",
      category: "Non-Technical",
      image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      details:
        "Capture the moment and showcase your photography skills in this creative competition.",
      registerLink: "https://forms.gle/zfkjg3mMP3ipD4gC9",
      rules: [
        "Phones or cameras allowed",
        "No photo editing allowed",
        "Theme will be announced on spot",
      ],
    },
  ];

  return (
    <div className="relative z-20 min-h-screen bg-white pt-16">
      {/* Featured Events Slider */}
      <div className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-between px-4 z-10">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        <div
          className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {featuredEvents.map((event, index) => (
            <div
              key={index}
              className="w-full h-full flex-shrink-0 relative"
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                <div className="text-white p-8">
                  <h2 className="text-4xl font-bold mb-2">{event.title}</h2>
                  <p className="text-lg">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {featuredEvents.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentSlide === index ? "bg-[#2A67C0]" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Rest of the Events Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl font-bold text-black mb-6">Our Events</h1>
            <p className="text-xl text-[#2A67C0] max-w-2xl mx-auto">
              Join us for exciting technical and non-technical events throughout
              the year
            </p>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {["Technical", "Non-Technical"].map((category) => (
            <div key={category} className="mb-16">
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold text-[#2A67C0] mb-8"
              >
                {category} Events
              </motion.h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events
                  .filter((event) => event.category === category)
                  .map((event, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="group [perspective:1000px]"
                    >
                      <div className="relative h-[500px] w-full transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                        {/* Front of Card */}
                        <div className="absolute inset-0 bg-white rounded-xl shadow-lg overflow-hidden border border-[#2A67C0]/20">
                          <div className="relative h-48 overflow-hidden">
                            <img
                              src={event.image}
                              alt={event.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300" />
                          </div>

                          <div className="p-6">
                            <h3 className="text-xl font-semibold text-[#2A67C0] mb-4">
                              {event.title}
                            </h3>
                            <div className="space-y-2 text-gray-600">
                              <div className="flex items-center">
                                <Calendar className="w-5 h-5 text-[#2A67C0] mr-2" />
                                {event.date}
                              </div>
                              <div className="flex items-center">
                                <MapPin className="w-5 h-5 text-[#2A67C0] mr-2" />
                                {event.location}
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-5 h-5 text-[#2A67C0] mr-2" />
                                {event.time}
                              </div>
                            </div>

                            <div className="mt-4 p-4 bg-[#2A67C0]/5 rounded-lg">
                              <p className="text-sm text-gray-600">
                                {event.details}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Back of Card */}
                        <div className="absolute inset-0 h-full w-full rounded-xl bg-white px-8 py-6 text-gray-900 [transform:rotateY(180deg)] [backface-visibility:hidden] border border-[#2A67C0]/20">
                          <div className="flex flex-col h-full">
                            <h3 className="text-2xl font-bold mb-4 text-[#2A67C0]">
                              Rules & Guidelines
                            </h3>
                            <ul className="space-y-4 mb-8">
                              {event.rules.map((rule, idx) => (
                                <li key={idx} className="flex items-start">
                                  <ArrowRight className="w-5 h-5 text-[#2A67C0] mr-2 flex-shrink-0 mt-0.5" />
                                  <span className="text-gray-600">{rule}</span>
                                </li>
                              ))}
                            </ul>
                            <motion.a
                              href={event.registerLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-auto text-center px-6 py-3 bg-[#2A67C0] hover:bg-[#2A67C0] text-black font-semibold rounded-lg transition-colors duration-200"
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                            >
                              Register Now
                            </motion.a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}