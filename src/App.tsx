import React from 'react';
import { Phone, Mail, Home, Building2, Sparkles, Wind, Truck, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Top Bar */}
      <div className="bg-rose-950 text-white py-2 px-4 md:px-8 text-sm flex flex-col sm:flex-row justify-between items-center z-50 relative">
        <div className="flex items-center space-x-6">
          <a href="mailto:ltsimonrestorationllc.1@gmail.com" className="flex items-center hover:text-rose-200 transition-colors">
            <Mail className="w-4 h-4 mr-2" />
            ltsimonrestorationllc.1@gmail.com
          </a>
        </div>
        <div className="flex items-center space-x-6 mt-2 sm:mt-0">
          <a href="tel:346-428-0023" className="flex items-center hover:text-rose-200 transition-colors font-medium tracking-wide">
            <Phone className="w-4 h-4 mr-2" />
            346-428-0023
          </a>
          <a href="tel:504-518-2033" className="flex items-center hover:text-rose-200 transition-colors font-medium tracking-wide">
            <Phone className="w-4 h-4 mr-2" />
            504-518-2033
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-2xl md:text-3xl font-extrabold text-rose-950 tracking-tight">
              L.T. Simon <span className="font-light text-gray-700">Restoration LLC</span>
            </h1>
          </div>
          <div className="hidden md:flex space-x-8 font-medium text-gray-600">
            <a href="#services" className="hover:text-rose-900 transition-colors">Services</a>
            <a href="#why-us" className="hover:text-rose-900 transition-colors">Why Us</a>
            <a href="#contact" className="hover:text-rose-900 transition-colors">Contact</a>
          </div>
          <a href="#contact" className="hidden md:inline-flex bg-rose-900 text-white px-7 py-2.5 rounded font-semibold hover:bg-rose-950 transition-colors items-center shadow-md">
            Get a Quote
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[650px] flex items-center bg-gray-900">
        {/* Realistic Image from Unsplash representing the living room shown in the business card photo */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80" 
            alt="Pristine modern living room" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/75 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="max-w-3xl text-white">
            <span className="inline-block py-1.5 px-4 rounded-full bg-rose-900/90 text-xs md:text-sm font-bold tracking-widest mb-6 border border-rose-700/50 uppercase shadow-sm">
              Residential & Commercial Services
            </span>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Expert Construction & <br/>
              <span className="text-rose-400">Disaster Cleaning</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
              Restoring your peace of mind with top-tier home construction, deep cleaning, and janitorial services for properties of all sizes.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#contact" className="bg-rose-700 hover:bg-rose-600 text-white px-8 py-4 rounded font-bold text-lg transition-all flex items-center justify-center shadow-lg shadow-rose-900/30">
                Contact Us Today <ChevronRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#services" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded font-bold text-lg transition-all flex items-center justify-center">
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h3 className="text-rose-900 font-bold tracking-widest uppercase mb-3 text-sm">What We Do</h3>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Comprehensive Restoration</h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
              From building your dream spaces to recovering them after a disaster, our professional team is equipped to handle all your residential and commercial needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100 hover:shadow-xl hover:border-rose-100 transition-all group">
              <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center mb-8 group-hover:bg-rose-900 transition-colors">
                <Home className="w-8 h-8 text-rose-900 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Home Construction</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                Professional residential construction services, renovations, and remodeling to bring your vision to life with quality craftsmanship.
              </p>
            </div>

            {/* Service 2 */}
            <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100 hover:shadow-xl hover:border-rose-100 transition-all group">
              <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center mb-8 group-hover:bg-rose-900 transition-colors">
                <Wind className="w-8 h-8 text-rose-900 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Disaster Cleaning</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                Rapid response restoration for unexpected damage. We mitigate loss and restore your property safely and efficiently.
              </p>
            </div>

            {/* Service 3 */}
            <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100 hover:shadow-xl hover:border-rose-100 transition-all group">
              <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center mb-8 group-hover:bg-rose-900 transition-colors">
                <Truck className="w-8 h-8 text-rose-900 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Move-in / Move-out</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                Deep cleaning services for transitions. Whether handing over keys or moving in, we ensure your space is spotless.
              </p>
            </div>

            {/* Service 4 */}
            <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100 hover:shadow-xl hover:border-rose-100 transition-all group">
              <div className="w-16 h-16 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center mb-8 group-hover:bg-rose-900 transition-colors">
                <Sparkles className="w-8 h-8 text-rose-900 group-hover:text-white transition-colors" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Janitorial Services</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                Routine and specialized cleaning for commercial facilities. Maintain a healthy, pristine environment for staff and clients.
              </p>
            </div>

            {/* Service 5 (Wide) */}
            <div className="bg-gray-50 rounded-2xl p-10 border border-gray-100 hover:shadow-xl hover:border-rose-100 transition-all group md:col-span-2 lg:col-span-2 flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="w-20 h-20 shrink-0 bg-white shadow-sm border border-gray-100 rounded-xl flex items-center justify-center group-hover:bg-rose-900 transition-colors">
                <Building2 className="w-10 h-10 text-rose-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4 text-center md:text-left">Residential & Commercial Focus</h4>
                <p className="text-gray-600 leading-relaxed text-center md:text-left text-lg">
                  Our expertise spans across both residential homes and commercial properties. We scale our teams and equipment to match the exact requirements of your project, ensuring consistent, high-quality results regardless of the job size.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Split Section */}
      <section id="why-us" className="py-24 bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                alt="Commercial cleaning team at work" 
                className="rounded-2xl shadow-2xl object-cover h-[600px] w-full"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <h3 className="text-rose-900 font-bold tracking-widest uppercase mb-3 text-sm">Why Partner With Us</h3>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">Trust Experience & Dedication</h2>
              <p className="text-gray-600 text-lg md:text-xl mb-10 leading-relaxed">
                We combine industry expertise with an unwavering commitment to customer satisfaction. When disaster strikes or you need a fresh start, we are the team you can rely on.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <CheckCircle2 className="w-8 h-8 text-rose-700 mt-1 shrink-0 mr-6" />
                  <div>
                    <h5 className="text-2xl font-bold text-gray-900 mb-2">Experienced Professionals</h5>
                    <p className="text-gray-600 text-lg">Highly trained staff equipped with the latest tools and techniques for construction and deep cleaning.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-8 h-8 text-rose-700 mt-1 shrink-0 mr-6" />
                  <div>
                    <h5 className="text-2xl font-bold text-gray-900 mb-2">Comprehensive Solutions</h5>
                    <p className="text-gray-600 text-lg">From the initial cleanup to the final touches of reconstruction, we handle the entire process smoothly.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <CheckCircle2 className="w-8 h-8 text-rose-700 mt-1 shrink-0 mr-6" />
                  <div>
                    <h5 className="text-2xl font-bold text-gray-900 mb-2">Commitment to Quality</h5>
                    <p className="text-gray-600 text-lg">We never cut corners. Every project is completed to the highest standards of safety and aesthetics.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 bg-rose-950 text-white relative overflow-hidden">
        {/* Abstract background pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="url(#grid)" />
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div className="pt-8">
              <h2 className="text-5xl font-extrabold mb-8 leading-tight">Ready to start <br/>your project?</h2>
              <p className="text-rose-100 text-xl mb-12 max-w-lg leading-relaxed">
                Reach out to L.T. Simon Restoration LLC today. Whether you need immediate disaster recovery, a thorough move-out clean, or a new construction project, we're here to help.
              </p>
              
              <div className="space-y-8">
                <a href="tel:346-428-0023" className="flex items-center group p-4 -ml-4 rounded-xl hover:bg-rose-900 transition-colors">
                  <div className="w-14 h-14 bg-rose-800 rounded-full flex items-center justify-center mr-6 group-hover:bg-white transition-colors shadow-inner">
                    <Phone className="w-6 h-6 text-white group-hover:text-rose-900 transition-colors" />
                  </div>
                  <div>
                    <p className="text-rose-300 text-sm font-semibold tracking-wide uppercase mb-1">Primary Phone</p>
                    <p className="text-3xl font-bold tracking-wide">346-428-0023</p>
                  </div>
                </a>
                
                <a href="tel:504-518-2033" className="flex items-center group p-4 -ml-4 rounded-xl hover:bg-rose-900 transition-colors">
                  <div className="w-14 h-14 bg-rose-800 rounded-full flex items-center justify-center mr-6 group-hover:bg-white transition-colors shadow-inner">
                    <Phone className="w-6 h-6 text-white group-hover:text-rose-900 transition-colors" />
                  </div>
                  <div>
                    <p className="text-rose-300 text-sm font-semibold tracking-wide uppercase mb-1">Secondary Phone</p>
                    <p className="text-3xl font-bold tracking-wide">504-518-2033</p>
                  </div>
                </a>

                <a href="mailto:ltsimonrestorationllc.1@gmail.com" className="flex items-center group p-4 -ml-4 rounded-xl hover:bg-rose-900 transition-colors">
                  <div className="w-14 h-14 bg-rose-800 rounded-full flex items-center justify-center mr-6 group-hover:bg-white transition-colors shadow-inner">
                    <Mail className="w-6 h-6 text-white group-hover:text-rose-900 transition-colors" />
                  </div>
                  <div>
                    <p className="text-rose-300 text-sm font-semibold tracking-wide uppercase mb-1">Email Address</p>
                    <p className="text-xl md:text-2xl font-semibold break-all">ltsimonrestorationllc.1@gmail.com</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-2xl text-gray-900">
              <h3 className="text-3xl font-extrabold mb-8 text-gray-900">Send us a message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input type="text" id="name" className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-4 focus:ring-rose-900/20 focus:border-rose-900 outline-none transition-all text-lg" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                  <input type="email" id="email" className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-4 focus:ring-rose-900/20 focus:border-rose-900 outline-none transition-all text-lg" placeholder="john@example.com" />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-gray-700 mb-2">Service Needed</label>
                  <select id="service" className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-4 focus:ring-rose-900/20 focus:border-rose-900 outline-none transition-all bg-white text-lg appearance-none">
                    <option>Home Construction</option>
                    <option>Disaster Cleaning</option>
                    <option>Move-in / Move-out</option>
                    <option>Janitorial</option>
                    <option>Other / General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                  <textarea id="message" rows={5} className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:ring-4 focus:ring-rose-900/20 focus:border-rose-900 outline-none transition-all resize-none text-lg" placeholder="How can we help you today?"></textarea>
                </div>
                <button type="submit" className="w-full bg-rose-900 hover:bg-rose-950 text-white font-bold py-5 rounded-xl transition-all mt-4 text-lg shadow-lg hover:shadow-xl">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-16 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <h4 className="text-white text-2xl font-extrabold mb-6">L.T. Simon <span className="font-light text-gray-400">Restoration LLC</span></h4>
            <p className="max-w-sm leading-relaxed mb-8 text-lg">
              Expert residential and commercial construction, disaster cleaning, and janitorial services you can trust.
            </p>
          </div>
          <div className="md:col-span-3">
            <h4 className="text-white text-lg font-bold mb-6 tracking-wide uppercase">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-rose-400 transition-colors text-lg">Services</a></li>
              <li><a href="#why-us" className="hover:text-rose-400 transition-colors text-lg">Why Us</a></li>
              <li><a href="#contact" className="hover:text-rose-400 transition-colors text-lg">Contact</a></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h4 className="text-white text-lg font-bold mb-6 tracking-wide uppercase">Contact Info</h4>
            <ul className="space-y-4 text-lg">
              <li className="flex items-center"><Phone className="w-5 h-5 mr-3 text-gray-500" /> 346-428-0023</li>
              <li className="flex items-center"><Phone className="w-5 h-5 mr-3 text-gray-500" /> 504-518-2033</li>
              <li className="flex items-center"><Mail className="w-5 h-5 mr-3 text-gray-500" /> ltsimonrestorationllc.1@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-gray-900 text-sm flex flex-col md:flex-row justify-between items-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} L.T. Simon Restoration LLC. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
