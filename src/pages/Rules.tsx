import { motion } from 'framer-motion';
import { AlertCircle, MapPin, Clock, IndianRupee, Award, Coffee, UserCheck, ShieldCheck } from 'lucide-react';

export function Rules() {
  const rules = [
    {
      icon: <UserCheck className="w-6 h-6 text-[#2A67C0]" />,
      title: "College ID",
      description: "Participants must carry their college ID card for verification."
    },
    {
      icon: <Clock className="w-6 h-6 text-[#2A67C0]" />,
      title: "Punctuality",
      description: "All events will commence at the scheduled time. Participants are expected to be punctual."
    },
    {
      icon: <Clock className="w-6 h-6 text-[#2A67C0]" />,
      title: "Reporting Time",
      description: "All participants must report by 8:45 AM on March 20, 2025, sharp."
    },
    {
      icon: <UserCheck className="w-6 h-6 text-[#2A67C0]" />,
      title: "Event Tags",
      description: "Participants must collect their event tags from the registration desk before their event."
    },
    {
      icon: <Award className="w-6 h-6 text-[#2A67C0]" />,
      title: "Jury's Decision",
      description: "The jury's decision will be final and binding in all matters."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#2A67C0]" />,
      title: "Dress Code",
      description: "Formal wear is mandatory for all participants."
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-[#2A67C0]" />,
      title: "Code of Conduct",
      description: "The use of any prohibited or restricted substances is strictly banned within the premises."
    },
    {
      icon: <Award className="w-6 h-6 text-[#2A67C0]" />,
      title: "Awards & Certificates",
      description: "Exciting prizes will be awarded to winners, and participation certificates will be provided to all attendees."
    },
    {
      icon: <Coffee className="w-6 h-6 text-[#2A67C0]" />,
      title: "Lunch & Refreshments",
      description: "Lunch and refreshments will be provided to all registered participants."
    }
  ];

  return (
    <div className="relative z-20 min-h-screen bg-black text-white pt-24">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            GENERAL GUIDELINES & RULES
          </h1>
          <p className="text-xl text-[#2A67C0]">TECH MERAKI 3.0</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {rules.map((rule, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-black border border-[#2A67C0]/20 rounded-xl p-6 hover:border-[#2A67C0] transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-[#2A67C0]/10 rounded-lg">
                  {rule.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{rule.title}</h3>
                  <p className="text-gray-300">{rule.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-black border border-[#2A67C0]/20 rounded-xl p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <IndianRupee className="w-6 h-6 text-[#2A67C0] mr-2" />
              Registration Fee
            </h2>
            <p className="text-xl text-gray-300">
              ₹ 300/- per head for both technical and non-technical events.
            </p>
          </div>

          <div className="bg-black border border-[#2A67C0]/20 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <MapPin className="w-6 h-6 text-[#2A67C0] mr-2" />
              Venue
            </h2>
            <p className="text-xl text-gray-300">
              SRL Auditorium, PSNA College of Engineering and Technology
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-[#2A67C0]">
            Ensure adherence to the rules for a smooth and successful symposium experience!
          </p>
        </motion.div>
      </div>
    </div>
  );
}