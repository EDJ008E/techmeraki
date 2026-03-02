import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState(2025);
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredImages = [
    {
      url: "/images/workshop/code.jpg",
      title: "CodeTantra Hands-on Workshop"
    },
    {
      url: "/images/workshop/AIML.jpg",
      title: "Deploying AI/ML Models"
    },
    {
      url: "/images/workshop/LinguaSkills.jpg",
      title: "LinguaSkills"
    },
    {
      url: "/images/workshop/IOT.jpg",
      title: "Internet of Things Training"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredImages.length) % featuredImages.length);
  };

  const images: { [key: number]: { url: string; title?: string }[] } = {
    2023: [
      {
        url: "/images/2023/sypmo.jpg",
        title: "Sypmo 2023"
      },
      {
        url: "/images/2023/Short Film.jpg",
        title: "Short Film"
      },
      {
        url: "/images/2023/registartion.jpg",
        title: "Registration"
      },
    ],
    2024: [
      {
        url: "/images/2024/IMG_1127.JPG",
        title: "Chief Guest"
      },
      {
        url: "/images/2024/IMG_1400.JPG",
        title: "Speaker"
      },
      {
        url: "/images/2024/IMG_1312.JPG",
        title: "Techie Of The year"
      },
      {
        url: "/images/2024/IMG_1319.JPG",
        title: "Techie Of The year"
      },
      {
        url: "/images/2024/IMG_1132.JPG",
        title: "Faculty Coordinator"

      },
      {
        url: "/images/2024/IMG_1138.JPG",
        title: "President"
      },
      {
        url: "/images/2024/IMG-20240428-WA0064.jpg",
        title: "intradepartment Event"
      },
      {
        url: "/images/2024/IMG_0169.JPG",
        title: "intradepartment Event"
      },
      {
        url: "/images/2024/IMG_0121.JPG",
        title: "intradepartment Event"
      },
      {
        url: "/images/2024/IMG_0099.JPG",
        title: "intradepartment Event"
      },
      {
        url: "/images/2024/IMG_0295.JPG",
        title: "intradepartment Event"
      },
      {
        url: "/images/2024/IMG20240328141523.jpg",
        title: "intradepartment Event"
      },
    ],
    2025: [
      {
        url: "/images/2025/IMG_1483.JPG",
        title: "intradepartment Event"
      },
      {
        url: "/images/2025/IMG-20250306-WA0003.jpg",
         title: "intradepartment Event"
      },
      {
        url: "/images/2025/IMG_1832.JPG",
         title: "intradepartment Event"
      },
      {
        url: "/images/2025/IMG_2041.JPG",
         title: "intradepartment Event"
      },
      {
        url: "/images/2025/IMG_1976.JPG",
         title: "intradepartment Event"
      },
      {
        url: "/images/2025/IMG_0134.JPG",
         title: "intradepartment Event"
      },
    ],
  };

  return (
    <div className="relative z-20 min-h-screen bg-white pt-16">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl font-bold text-black mb-6">Our Gallery</h1>
            <p className="text-xl text-[#2A67C0] max-w-2xl mx-auto mb-12">
              Explore moments from our events and workshops
            </p>
          </motion.div>

          {/* Featured Images Slider */}
          <div className="relative h-[500px] mb-16 overflow-hidden rounded-xl">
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
              {featuredImages.map((image, index) => (
                <div
                  key={index}
                  className="w-full h-full flex-shrink-0 relative"
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                    <div className="text-white p-8">
                      <h2 className="text-2xl font-bold">{image.title}</h2>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {featuredImages.map((_, index) => (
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
        </div>
      </motion.section>

      <div className="flex justify-center my-6">
        {[2023, 2024, 2025].map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={`mx-2 px-6 py-2 rounded-full text-lg font-semibold transition-all ${
              selectedYear === year
                ? "bg-[#2A67C0] text-black"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images[selectedYear].map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group cursor-pointer"
              onClick={() => setSelectedImage(image.url)}
            >
              <div className="aspect-square w-full overflow-hidden rounded-xl border border-gray-200">
                <img
                  src={image.url}
                  alt={image.title || `Gallery Image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center transition-opacity">
                  <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100">
                    {image.title || `Gallery Image ${index + 1}`}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              className="absolute top-4 right-4 text-white p-2 hover:bg-[#2A67C0] hover:text-black rounded-full transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>
            <motion.img
              src={selectedImage}
              alt="Selected"
              className="max-w-full max-h-[90vh] object-contain"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}