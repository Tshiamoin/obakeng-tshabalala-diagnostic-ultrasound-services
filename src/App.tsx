/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Activity, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  ShieldCheck, 
  Stethoscope, 
  Calendar,
  Menu,
  X,
  MessageSquare,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const services = [
  {
    title: "Pregnancy Sonar",
    description: "Comprehensive scans including 1st, 2nd, and 3rd trimester assessments.",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: "Abdominal & Pelvic Sonar",
    description: "Detailed imaging of internal organs for diagnostic accuracy.",
    icon: <Stethoscope className="w-6 h-6" />,
  },
  {
    title: "Breast, Neck & Testicular",
    description: "Specialized soft tissue imaging for various diagnostic needs.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    title: "Vascular Doppler",
    description: "Venous, arterial, and carotid doppler sonar for blood flow assessment.",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: "Musculoskeletal Sonar",
    description: "Imaging for ligaments, tendons, muscles, and soft tissue.",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: "Cranial Neonatal Sonar",
    description: "Specialized imaging for newborns and infants.",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: "Heart Sonar",
    description: "Echocardiography for detailed cardiac assessment.",
    icon: <Activity className="w-6 h-6" />,
  }
];

const Navbar = ({ onBookClick }: { onBookClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#1a2b4b] text-white sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex flex-col justify-center">
            <h1 className="text-xl md:text-3xl font-bold leading-tight">
              Obakeng Tshabalala
            </h1>
            <p className="text-[#4ebccb] font-semibold text-sm md:text-lg">
              Diagnostic Ultrasound Services
            </p>
          </div>
          
          <div className="hidden lg:flex items-center space-x-8">
            <div className="text-xs text-right opacity-80">
              <p>Practice no: 0642878</p>
              <p>HPCSA no: DR 0116254</p>
            </div>
            <a href="#services" className="hover:text-[#4ebccb] font-medium transition-colors">Services</a>
            <a href="#contact" className="hover:text-[#4ebccb] font-medium transition-colors">Contact</a>
            <button 
              onClick={onBookClick}
              className="bg-[#4ebccb] text-[#1a2b4b] px-6 py-2 rounded-full font-bold hover:bg-white transition-all shadow-md"
            >
              BOOK NOW
            </button>
          </div>

          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1a2b4b] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 hover:text-[#4ebccb]">Services</a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 hover:text-[#4ebccb]">Contact</a>
              <div className="px-3 py-2 text-xs opacity-60">
                <p>Practice no: 0642878</p>
                <p>HPCSA no: DR 0116254</p>
              </div>
              <div className="pt-4">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    onBookClick();
                  }}
                  className="w-full bg-[#4ebccb] text-[#1a2b4b] px-6 py-3 rounded-xl font-bold text-center"
                >
                  BOOK NOW
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const BookingModal = () => (
    <AnimatePresence>
      {isBookingOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBookingOpen(false)}
            className="absolute inset-0 bg-[#1a2b4b]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
          >
            <div className="bg-[#1a2b4b] p-6 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Make an Appointment</h3>
                <p className="text-[#4ebccb] text-sm font-medium">Obakeng Tshabalala Diagnostic Ultrasound</p>
              </div>
              <button 
                onClick={() => setIsBookingOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* Working Hours */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" /> Working Hours
                </h4>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Monday - Saturday</span>
                    <span className="text-[#4ebccb] font-bold">08:00 AM - 17:30 PM</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 italic">* Usually with appointments</p>
                </div>
              </div>

              {/* Contact Methods */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Contact to Book
                </h4>
                <div className="grid gap-4">
                  <a href="tel:+27721100502" className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-[#4ebccb] hover:bg-[#4ebccb]/5 transition-all group">
                    <div className="bg-[#4ebccb]/10 p-3 rounded-xl text-[#4ebccb] group-hover:bg-[#4ebccb] group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Call Us</p>
                      <p className="font-bold text-[#1a2b4b]">0721 100 502</p>
                    </div>
                  </a>
                  
                  <a href="https://wa.me/27824985887" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-[#25D366] hover:bg-[#25D366]/5 transition-all group">
                    <div className="bg-[#25D366]/10 p-3 rounded-xl text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">WhatsApp</p>
                      <p className="font-bold text-[#1a2b4b]">0824 985 887</p>
                    </div>
                  </a>

                  <a href="mailto:Obakengtshabalalaultraservices@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:border-[#4ebccb] hover:bg-[#4ebccb]/5 transition-all group">
                    <div className="bg-[#4ebccb]/10 p-3 rounded-xl text-[#4ebccb] group-hover:bg-[#4ebccb] group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">Email Us</p>
                      <p className="font-bold text-[#1a2b4b] truncate">Obakengtshabalalaultraservices@gmail.com</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500">
                Location: <span className="font-semibold text-[#1a2b4b]">Letlhabile block b 1463</span>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar onBookClick={() => setIsBookingOpen(true)} />
      <BookingModal />

      {/* Hero Section */}
      <section className="relative bg-[#1a2b4b] py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-10 left-10 opacity-20">
          <div className="w-24 h-24 border-4 border-[#4ebccb] rounded-full flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-[#4ebccb] rounded-full"></div>
          </div>
        </div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <Activity className="w-32 h-32 text-[#4ebccb]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                  Inspired to provide <span className="text-[#4ebccb]">best healthcare</span> services to our people
                </h2>
                <p className="text-xl text-blue-100/80 mb-10 leading-relaxed">
                  Professional diagnostic ultrasound services with a focus on accuracy, care, and community health.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setIsBookingOpen(true)}
                    className="bg-[#4ebccb] text-[#1a2b4b] px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all shadow-xl"
                  >
                    BOOK AN APPOINTMENT
                  </button>
                  <a href="tel:+27721100502" className="bg-white/10 text-white border border-white/20 backdrop-blur-sm px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2">
                    <Phone className="w-5 h-5" /> CALL US
                  </a>
                </div>
              </motion.div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#4ebccb]/20 rounded-3xl blur-2xl"></div>
                <img 
                  src="\src\dc294309-4c5e-4875-ad3a-6658b979620f-2.jpg" 
                  alt="Professional Ultrasound Machine" 
                  className="relative rounded-3xl shadow-2xl border-4 border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-12">
            <div className="h-12 w-2 bg-[#4ebccb] rounded-full"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b4b] uppercase tracking-wider">Our Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:border-[#4ebccb]/30 transition-all shadow-sm"
              >
                <div className="bg-[#4ebccb]/10 text-[#4ebccb] w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1a2b4b] mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info & Hours Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-[#4ebccb] p-3 rounded-xl text-white">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a2b4b] uppercase tracking-wide">Open Hours</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                    <span className="font-semibold text-lg">Monday - Saturday</span>
                    <span className="text-[#4ebccb] font-bold">08:00 AM - 17:30 PM</span>
                  </div>
                  <p className="text-slate-500 italic flex items-center gap-2">
                    <Info className="w-4 h-4" /> Usually with appointments
                  </p>
                </div>
              </div>

              <div className="bg-[#1a2b4b] p-8 rounded-3xl text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#4ebccb]/10 rounded-full -mr-16 -mt-16"></div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <MapPin className="text-[#4ebccb]" /> Location & Directions
                </h3>
                <p className="text-lg mb-4 opacity-90">
                  Letlhabile block b 1463
                </p>
                <div className="bg-white/10 p-4 rounded-xl border border-white/10">
                  <p className="text-sm font-medium text-[#4ebccb] mb-1">Directions:</p>
                  <p className="text-sm opacity-80">
                    Next to Sorento shops, Methodist church or Dr Ntsoko surgery
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-[#4ebccb] absolute -top-4 -left-4 w-24 h-24 rounded-3xl -z-10"></div>
              <img 
                src="https://eradradiology.com/wp-content/uploads/2024/10/DSC1074-Edit_web-1024x683.jpg" 
                alt="Diagnostic Sonar Scan" 
                className="rounded-3xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="bg-[#4ebccb] p-3 rounded-full text-white">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Quality Care</p>
                    <p className="text-[#1a2b4b] font-bold">Accurate Diagnostic Results</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id="contact" className="bg-[#1a2b4b] text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-16">
            <div>
              <h4 className="text-2xl font-bold mb-6">Obakeng Tshabalala</h4>
              <p className="text-[#4ebccb] font-bold mb-6">Diagnostic Ultrasound Services</p>
              <p className="opacity-70 leading-relaxed italic">
                "inspired to provide best healthcare services to our people"
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-lg font-bold uppercase tracking-widest text-[#4ebccb]">Get In Touch</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 group">
                  <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#4ebccb] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs opacity-50">Phone Call</p>
                    <a href="tel:+27721100502" className="font-bold hover:text-[#4ebccb]">0721 100 502</a>
                  </div>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#4ebccb] transition-colors">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs opacity-50">WhatsApp</p>
                    <a href="https://wa.me/27824985887" className="font-bold hover:text-[#4ebccb]">0824 985 887</a>
                  </div>
                </li>
                <li className="flex items-center gap-4 group">
                  <div className="bg-white/10 p-3 rounded-full group-hover:bg-[#4ebccb] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-xs opacity-50">Email Address</p>
                    <a href="mailto:Obakengtshabalalaultraservices@gmail.com" className="font-bold hover:text-[#4ebccb] truncate block">
                      Obakengtshabalalaultraservices@gmail.com
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold uppercase tracking-widest text-[#4ebccb] mb-6">Practice Info</h4>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="opacity-60">Practice no:</span>
                  <span className="font-mono font-bold">0642878</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="opacity-60">HPCSA no:</span>
                  <span className="font-mono font-bold">DR 0116254</span>
                </div>
                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="w-full bg-[#4ebccb] text-[#1a2b4b] py-3 rounded-xl font-bold mt-4 hover:bg-white transition-all text-center"
                >
                  BOOK NOW
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-sm opacity-40">
            <p>&copy; {new Date().getFullYear()} Obakeng Tshabalala Diagnostic Ultrasound Services. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
