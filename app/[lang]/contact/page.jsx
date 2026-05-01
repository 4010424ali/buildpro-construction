'use client';

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <section className="relative py-32 md:py-48 flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0 z-0">
          <Image src="/hero-modern.png" alt="Contact" fill className="object-cover opacity-50" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-background/20" />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
              <span className="w-8 h-[2px] bg-blue-600"></span> Reach Out <span className="w-8 h-[2px] bg-blue-600"></span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading text-white mb-6">Contact Us</h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto">Get in touch with our experts to discuss your upcoming project requirements.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4">
         <div className="grid lg:grid-cols-5 gap-12 lg:gap-8">
            
            <div className="lg:col-span-2 space-y-8">
               <div>
                  <h2 className="text-4xl font-black font-heading mb-4">Let's Talk.</h2>
                  <p className="text-muted-foreground leading-relaxed">Fill out the form to request a free quote, or reach out to us directly through our office contacts.</p>
               </div>

               <div className="space-y-6">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-secondary text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <MapPin size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Head Office</h4>
                        <p className="text-muted-foreground">123 Horizon Tower, Block 4,<br/>Clifton, Karachi, Pakistan</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-secondary text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <Phone size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Phone Lines</h4>
                        <p className="text-muted-foreground">+92 300 1234567<br/>+92 21 3456789</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-secondary text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <Mail size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Email Address</h4>
                        <p className="text-muted-foreground">info@buildpro.com.pk<br/>quotes@buildpro.com.pk</p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-secondary text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                        <Clock size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-lg">Business Hours</h4>
                        <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 6:00 PM<br/>Sunday: Closed</p>
                     </div>
                  </div>
               </div>
            </div>

            <div className="lg:col-span-3">
               <div className="glass p-8 md:p-10 rounded-3xl shadow-xl">
                  <h3 className="text-2xl font-black font-heading mb-8">Send Us A Message</h3>
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-sm font-semibold ml-1">Full Name</label>
                           <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-medium" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-semibold ml-1">Email Address</label>
                           <input type="email" className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-medium" placeholder="john@example.com" />
                        </div>
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-sm font-semibold ml-1">Phone Number</label>
                           <input type="tel" className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-medium" placeholder="+92 300 0000000" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-sm font-semibold ml-1">Subject / Project Type</label>
                           <select className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-medium appearance-none">
                              <option>Commercial Construction</option>
                              <option>Residential Project</option>
                              <option>Industrial Facility</option>
                              <option>Renovation</option>
                              <option>Other Inquiry</option>
                           </select>
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-semibold ml-1">Project Details</label>
                        <textarea className="w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all font-medium resize-none" rows="5" placeholder="Tell us about the scope, location, and timeline of your project..."></textarea>
                     </div>
                     <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-blue-600/30">
                        Submit Request <Send size={18} />
                     </button>
                  </form>
               </div>
            </div>

         </div>
      </section>

      <div className="h-96 w-full relative">
         {/* Placeholder for map */}
         <div className="absolute inset-0 bg-secondary/50 flex flex-col items-center justify-center grayscale opacity-80 mix-blend-luminosity hover:grayscale-0 hover:mix-blend-normal transition-all duration-1000 cursor-pointer">
            <MapPin size={48} className="text-blue-600 mb-4" />
            <span className="font-bold text-xl uppercase tracking-widest text-foreground">Interactive Map Integration</span>
         </div>
      </div>
    </>
  );
}
