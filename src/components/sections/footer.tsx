import Image from 'next/image';
import { Facebook, Instagram, Linkedin, MapPin, Phone, ChevronDown } from 'lucide-react';

const QuickLinks = [
  { href: "#", text: "Address" },
  { href: "#", text: "Prescriptions" },
  { href: "#", text: "Editorial Policy" },
  { href: "#", text: "FAQs" },
  { href: "#", text: "Medicine Interaction Checker" },
];

const Policies = [
  { href: "#", text: "Disclaimer" },
  { href: "#", text: "Terms & Conditions" },
  { href: "#", text: "Privacy Policy" },
  { href: "#", text: "Shipping Policy" },
  { href: "#", text: "Cancellation Policy" },
  { href: "#", text: "Refund Policy" },
];

const SocialLinks = [
  { href: "#", icon: Facebook },
  { href: "#", icon: Linkedin },
  { href: "#", icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="bg-[#f8f8f8] font-body">
      <div className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* About Column */}
            <div className="space-y-4">
              <a href="#">
                <Image
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/images/logo-1.webp?"
                  alt="ApotheCare Logo"
                  width={170}
                  height={45}
                  className="h-auto"
                />
              </a>
              <p className="text-sm text-[#555] leading-6">
                Apothecare Specialities Pvt Ltd was founded with a clear mission: to make super-specialty medicines easily accessible to every patient, ensuring quality healthcare for all.
              </p>
              <ul className="flex items-center space-x-3 pt-2">
                {SocialLinks.map((social, index) => (
                  <li key={index}>
                    <a
                      href={social.href}
                      className="flex items-center justify-center w-[38px] h-[38px] rounded-full bg-[#7B68B8] text-white hover:bg-[#5a4a73] transition-colors"
                      aria-label={social.icon.displayName}
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div className="lg:pl-8">
              <h3 className="text-lg font-semibold text-[#444444] mb-6 font-display">Contact</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <Phone className="w-5 h-5 text-[#7B68B8] mr-3 mt-0.5 flex-shrink-0" />
                  <p>
                    <a href="tel:+916363826363" className="text-[#7B68B8] hover:text-[#5a4a73]">
                      +91 63638 26363
                    </a>
                  </p>
                </li>
                <li className="flex items-start">
                  <Phone className="w-5 h-5 text-[#7B68B8] mr-3 mt-0.5 flex-shrink-0" />
                  <p>
                    <a href="tel:+919606032337" className="text-[#7B68B8] hover:text-[#5a4a73]">
                      +91 96060 32337
                    </a>
                  </p>
                </li>
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-[#7B68B8] mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-[#555] leading-6">
                    #63, 1st Floor, MSR Road, Gokula Extn, Opp. Divya MSR Apartments, Bangalore-560054
                  </p>
                </li>
              </ul>
            </div>

            {/* Quick Links / Policies Columns */}
            <div className="lg:pl-4">
              <h3 className="text-lg font-semibold text-[#444444] mb-6 font-display">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                {QuickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-[#7B68B8] hover:text-[#5a4a73]">
                      {link.text || link.anan}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#444444] mb-6 font-display">Policies</h3>
              <ul className="space-y-3 text-sm">
                {Policies.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-[#7B68B8] hover:text-[#5a4a73]">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Language Selector a bit separated on mobile */}
          <div className="mt-8 lg:mt-0 lg:hidden">
              <h3 className="text-lg font-semibold text-[#444444] mb-6 font-display">Change Language</h3>
              <div className="max-w-[265px]">
                  <div className="relative border border-gray-300 rounded-md p-2 flex items-center justify-between bg-white cursor-pointer">
                      <span>Select Language</span>
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center mt-2">
                       <span className="text-xs text-gray-500 mr-2">Powered by</span>
                       <Image
                           src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/bedfe907-b010-4226-9205-10f25724bfb9-apothecare-in/assets/icons/googlelogo_color_42x16dp-3.png?"
                           alt="Google Translate"
                           width={56}
                           height={20}
                       />
                   </div>
              </div>
          </div>
        </div>
      </div>

      <div className="bg-[#7B68B8] text-white text-sm py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
            <p className="mb-2 md:mb-0">
              Apothecare Specialities Pvt Ltd (™), 2025. All rights reserved. Every medication is dispensed in accordance with the 1940 Drugs and Cosmetics Regulations. Requests for Schedule X and habit-forming medications are not processed.
            </p>
            <p className="flex-shrink-0 whitespace-nowrap">
              Developed by <a href="#" className="font-semibold hover:underline">Weblozy</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}