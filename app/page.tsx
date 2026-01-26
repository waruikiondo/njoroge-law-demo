'use client';

import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Landmark, Briefcase, FileSignature, ChevronRight, Building2, Scale, Phone, Mail, MapPin } from 'lucide-react';

// --- COMPONENTS ---

const SectionTitle = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="mb-16 md:w-2/3">
    <motion.span 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="text-blue-900 font-bold tracking-widest uppercase text-xs block mb-3"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="font-serif text-4xl md:text-5xl text-slate-900 font-bold leading-tight"
    >
      {title}
    </motion.h2>
    <div className="h-1 w-20 bg-blue-900 mt-6"></div>
  </div>
);

const PracticeCard = ({ icon: Icon, title, points }: { icon: any, title: string, points: string[] }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 border-t-4 border-blue-900 shadow-sm hover:shadow-xl transition-all duration-300 group"
  >
    <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-900 transition-colors">
      <Icon className="w-8 h-8 text-blue-900 group-hover:text-white transition-colors" />
    </div>
    <h3 className="font-serif text-2xl font-bold text-slate-900 mb-4">{title}</h3>
    <ul className="space-y-3">
      {points.map((point, i) => (
        <li key={i} className="flex items-start text-slate-600 text-sm">
          <ChevronRight className="w-4 h-4 text-blue-900 mt-1 mr-2 flex-shrink-0" />
          {point}
        </li>
      ))}
    </ul>
  </motion.div>
);

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans text-slate-800 bg-white selection:bg-blue-900 selection:text-white">
      
      {/* NAVIGATION */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-4' : 'bg-white/95 backdrop-blur-sm py-6 border-b border-slate-100'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl font-bold text-slate-900 tracking-tight leading-none">NJOROGE KIARIE</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-900 font-bold mt-1">& COMPANY ADVOCATES LLP</span>
          </div>
          <div className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-600">
            <a href="#firm" className="hover:text-blue-900 transition">The Firm</a>
            <a href="#practice" className="hover:text-blue-900 transition">Practice Areas</a>
            <a href="#partner" className="hover:text-blue-900 transition">Leadership</a>
          </div>
          <a href="#contact" className="bg-slate-900 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-blue-900 transition-colors">
            Contact
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-slate-900">
             {/* Corporate Architecture Image */}
             <motion.div 
                className="w-full h-full opacity-30 bg-cover bg-center"
                style={{ 
                    y, // Parallax effect
                    backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" 
                }}
             />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="bg-blue-900 text-white px-4 py-1 text-xs font-bold uppercase tracking-widest mb-6 inline-block">
              Corporate & Commercial Specialists
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-white font-bold leading-tight mb-8">
              Legal Strategy for <br/>
              <span className="text-blue-200">Complex Transactions.</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl border-l-2 border-blue-900 pl-6">
              Leveraging over a decade of banking, securities, and corporate experience to protect your business interests.
            </p>
            <div className="flex gap-4">
              <a href="#practice" className="bg-white text-slate-900 px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-blue-50 transition">
                Our Expertise
              </a>
              <a href="#partner" className="border border-slate-600 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-slate-800 transition">
                Meet the Partner
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      {/* THE PARTNER (High Trust Signals) */}
      <section id="partner" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2 relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-50 z-0"></div>
                
                {/* --- IMAGE FIX --- 
                    1. h-[400px] on mobile to prevent extreme zooming, h-[500px] on desktop.
                    2. object-top to force the face to be visible.
                */}
                <div className="bg-slate-200 w-full h-[400px] md:h-[500px] flex items-center justify-center relative z-10 overflow-hidden shadow-lg rounded-sm">
                    <img 
                      src="/mbuthia.jpeg" 
                      className="object-cover object-top w-full h-full grayscale hover:grayscale-0 transition-all duration-500" 
                      alt="Mbuthia Njoroge - Managing Partner" 
                    />
                </div>
                
                <div className="absolute -bottom-6 -right-6 md:-right-6 right-4 bg-blue-900 text-white p-6 md:p-8 z-20 max-w-xs shadow-xl">
                    <p className="font-serif text-lg md:text-xl italic">"We approach legal risk mitigation with the precision of a financial institution."</p>
                </div>
            </div>
            
            <div className="md:w-1/2">
                <span className="text-blue-900 font-bold tracking-widest uppercase text-xs">Managing Partner</span>
                <h2 className="font-serif text-4xl text-slate-900 font-bold mt-2 mb-6">Mbuthia Njoroge</h2>
                <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                    With over 10 years of high-level legal experience, Mbuthia Njoroge brings a unique "insider" perspective to commercial law.
                </p>
                <p className="text-slate-600 leading-relaxed mb-8">
                    Prior to establishing the firm, he served as <strong>Legal Counsel at KCB Bank Group</strong> for nearly a decade, where he structured complex credit transactions and managed securities perfection. His background also includes tenure at top-tier firms <em>Raffman Dhanji Elms & Virdee</em> and <em>Taibjee & Bhalla Advocates</em>.
                </p>
                
                <div className="grid grid-cols-2 gap-6 border-t border-slate-200 pt-8">
                    <div className="border-l-2 border-blue-900 pl-4">
                        <h4 className="font-bold text-slate-900 text-xl">9+ Years</h4>
                        <p className="text-xs text-slate-500 uppercase mt-1">Banking Legal Counsel</p>
                    </div>
                    <div className="border-l-2 border-blue-900 pl-4">
                        <h4 className="font-bold text-slate-900 text-xl">Expertise</h4>
                        <p className="text-xs text-slate-500 uppercase mt-1">Securities & Risk</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS (Based on Resume) */}
      <section id="practice" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <SectionTitle title="Areas of Specialization" subtitle="Core Competencies" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PracticeCard 
                icon={Landmark}
                title="Banking & Securities"
                points={[
                    "Securities perfection & management",
                    "Facility agreements & term sheets",
                    "Credit-related transaction structuring",
                    "Legal risk analysis for lending"
                ]}
            />
            <PracticeCard 
                icon={Building2}
                title="Corporate Commercial"
                points={[
                    "Contract lifecycle management",
                    "Structuring commercial transactions",
                    "Mergers & Acquisitions support",
                    "Legal opinions & research"
                ]}
            />
            <PracticeCard 
                icon={FileSignature}
                title="Real Estate & Conveyancing"
                points={[
                    "Charges, Transfers & Mortgages",
                    "Leases & Commercial Property Law",
                    "Chattel Mortgages",
                    "Due diligence & land transactions"
                ]}
            />
          </div>
        </div>
      </section>

      {/* "WHY US" STRIP */}
      <section className="bg-blue-900 text-white py-20">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-blue-800">
                <div className="p-4">
                    <Scale className="w-10 h-10 mx-auto mb-4 text-blue-300" />
                    <h3 className="font-bold text-lg mb-2">Risk Mitigation</h3>
                    <p className="text-blue-200 text-sm max-w-xs mx-auto">Identifying legal risks before they become liabilities, proposing strategic mitigation strategies.</p>
                </div>
                <div className="p-4">
                    <Briefcase className="w-10 h-10 mx-auto mb-4 text-blue-300" />
                    <h3 className="font-bold text-lg mb-2">Business First</h3>
                    <p className="text-blue-200 text-sm max-w-xs mx-auto">Having worked in-house, we understand that legal advice must make commercial sense.</p>
                </div>
                <div className="p-4">
                    <FileSignature className="w-10 h-10 mx-auto mb-4 text-blue-300" />
                    <h3 className="font-bold text-lg mb-2">Efficiency</h3>
                    <p className="text-blue-200 text-sm max-w-xs mx-auto">Driving the contract lifecycle from drafting through negotiation to execution swiftly.</p>
                </div>
            </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <SectionTitle title="Visit Our Chambers" subtitle="Contact Us" />
                    <p className="text-slate-600 mb-8 leading-relaxed">
                        We are conveniently located along the Eastern Bypass. Contact us to schedule a consultation regarding your corporate or commercial needs.
                    </p>
                    
                    <div className="space-y-8">
                        <div className="flex items-start group">
                            <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-sm mr-6 group-hover:bg-blue-900 transition-colors">
                                <MapPin className="text-blue-900 w-6 h-6 group-hover:text-white transition-colors" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Northpak Building</h4>
                                <p className="text-slate-500">Eastern Bypass, Ruiru, Kenya</p>
                            </div>
                        </div>
                        <div className="flex items-start group">
                            <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-sm mr-6 group-hover:bg-blue-900 transition-colors">
                                <Mail className="text-blue-900 w-6 h-6 group-hover:text-white transition-colors" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Email Us</h4>
                                <p className="text-slate-500">info@njorogekiarie.com</p>
                            </div>
                        </div>
                        <div className="flex items-start group">
                            <div className="w-12 h-12 bg-blue-50 flex items-center justify-center rounded-sm mr-6 group-hover:bg-blue-900 transition-colors">
                                <Phone className="text-blue-900 w-6 h-6 group-hover:text-white transition-colors" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-lg">Call Us</h4>
                                <p className="text-slate-500">+254 700 000 000</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="bg-slate-50 p-10 shadow-lg border-t-4 border-blue-900">
                    <h3 className="font-serif text-2xl font-bold text-slate-900 mb-6">Request Consultation</h3>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input className="w-full p-4 border border-slate-200 focus:border-blue-900 outline-none text-sm bg-white" placeholder="First Name" />
                            <input className="w-full p-4 border border-slate-200 focus:border-blue-900 outline-none text-sm bg-white" placeholder="Phone Number" />
                        </div>
                        <input className="w-full p-4 border border-slate-200 focus:border-blue-900 outline-none text-sm bg-white" placeholder="Email Address" />
                        <textarea className="w-full p-4 border border-slate-200 focus:border-blue-900 outline-none text-sm bg-white h-32" placeholder="Brief details of your legal matter"></textarea>
                        <button className="w-full bg-blue-900 text-white font-bold uppercase tracking-widest py-4 hover:bg-slate-900 transition duration-300">
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 text-sm border-t border-slate-800">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 text-center md:text-left">
                <h4 className="text-white font-serif font-bold text-lg">NJOROGE KIARIE</h4>
                <p className="text-xs uppercase tracking-widest text-blue-400">Company Advocates LLP</p>
            </div>
            <div className="flex space-x-8">
                <a href="#" className="hover:text-white transition">Privacy Policy</a>
                <a href="#" className="hover:text-white transition">Terms of Service</a>
                <a href="#" className="hover:text-white transition">Staff Login</a>
            </div>
        </div>
        <div className="text-center mt-8 text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Njoroge Kiarie & Co. LLP. All rights reserved.
        </div>
      </footer>
    </div>
  );
}