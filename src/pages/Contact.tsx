import { Mail, MapPin, Phone, Linkedin, Instagram } from "lucide-react";

export function Contact() {
  return (
    <div className="relative z-20 min-h-screen bg-black text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column - Contact Information */}
          <div className="flex flex-col items-center text-center space-y-8">
            <a
              href="mailto:techmeraki@psnacet.edu.in"
              className="flex flex-col items-center space-y-3 hover:text-[#2A67C0] transition-colors duration-300"
            >
              <Mail className="w-6 h-6 text-[#2A67C0]" />
              <span>Contact on Mail</span>
            </a>

            <a
              href="https://maps.app.goo.gl/QPfpEm9cqSitum9Z7"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center space-y-3 hover:text-[#2A67C0] transition-colors duration-300"
            >
              <MapPin className="w-6 h-6 text-[#2A67C0]" />
              <span className="max-w-sm">
              Location
              </span>
            </a>

            <a
              href="https://www.linkedin.com/company/psnacet-aids/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center space-y-3 hover:text-[#2A67C0] transition-colors duration-300"
            >
              <Linkedin className="w-6 h-6 text-[#2A67C0]" />
              <span>Connect on LinkedIn</span>
            </a>

            <a
              href="https://www.instagram.com/techmeraki_3.0?igsh=MXhvMWdsOTV5NDd4"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center space-y-3 hover:text-[#2A67C0] transition-colors duration-300"
            >
              <Instagram className="w-6 h-6 text-[#2A67C0]" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          {/* Right Column - Coordinators */}
          <div className="flex flex-col items-center text-center space-y-12">
            <div className="space-y-4">
              <h3 className="text-[#2A67C0] text-xl font-semibold">
                Event Coordinator
              </h3>
              <div className="space-y-2">
                <p>Nithya R</p>
                <p>III Year AI&DS</p>
                <a
                  href="tel:+91 9385411013"
                  className="group flex items-center justify-center space-x-2 hover:text-[#2A67C0] transition-colors duration-300"
                >
                  <Phone className="w-5 h-5 text-[#2A67C0] group-hover:animate-pulse" />
                  <span>+91 93854 11013</span>
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center text-center space-y-12">
            <div className="space-y-4">
              <div className="space-y-2">
                <p>Harihara Sudhan A </p>
                <p>III Year AI&DS</p>
                <a
                  href="tel:+919940870299"
                  className="group flex items-center justify-center space-x-2 hover:text-[#2A67C0] transition-colors duration-300"
                >
                  <Phone className="w-5 h-5 text-[#2A67C0] group-hover:animate-pulse" />
                  <span>+91 9940870299</span>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[#2A67C0] text-xl font-semibold">
                Staff Coordinator
              </h3>
              <div className="space-y-2">
                <p>Mrs Deepa N</p>
                <p>AP/AI&DS</p>
                <a
                  href="tel:+917810099173"
                  className="group flex items-center justify-center space-x-2 hover:text-[#2A67C0] transition-colors duration-300"
                >
                  <Phone className="w-5 h-5 text-[#2A67C0] group-hover:animate-pulse" />
                  <span>+91 7810099173</span>  
                </a>
                <a
                  href="tel:+91 89407 13415"
                  className="group flex items-center justify-center space-x-2 hover:text-[#2A67C0] transition-colors duration-300"
                >
                  <Phone className="w-5 h-5 text-[#2A67C0] group-hover:animate-pulse" />
                  <span>+91 89407 13415</span>
                  
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);}