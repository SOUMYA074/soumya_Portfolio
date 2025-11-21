import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Twitter, Linkedin, ArrowUpRight, Instagram, X, Send } from 'lucide-react';
import { personalDetails, siteConfig } from '../data';

const Contact: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the mailto link
    const subjectEncoded = encodeURIComponent(formData.subject || "Portfolio Inquiry");
    const bodyEncoded = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    
    // Open email client
    window.location.href = `mailto:${personalDetails.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    
    // Close modal and reset form
    setIsModalOpen(false);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <footer id="contact" className="py-20 md:py-32 px-6 md:px-12 border-t border-neutral-200 dark:border-white/10 bg-white dark:bg-neutral-950 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 relative">
              <div className="w-full">
                  <motion.h2 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="text-[12vw] md:text-9xl font-bold tracking-tighter mb-6 text-neutral-900 dark:text-white leading-none"
                  >
                      {siteConfig.contact.title}
                  </motion.h2>
                  <p className="text-lg md:text-xl text-neutral-600 dark:text-gray-400 max-w-md mt-8 md:mt-0">
                      {siteConfig.contact.description}
                  </p>
              </div>
              
              {/* Contact Trigger Button */}
              <motion.button 
                  onClick={() => setIsModalOpen(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 md:mt-0 w-20 h-20 md:w-32 md:h-32 rounded-full bg-blue-600 flex items-center justify-center group cursor-pointer flex-shrink-0 self-end md:self-auto relative z-20 shadow-lg border-none outline-none"
                  title="Open Contact Form"
              >
                  <ArrowUpRight className="w-8 h-8 md:w-10 md:h-10 text-white group-hover:rotate-45 transition-transform duration-300" />
              </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-neutral-200 dark:border-white/10 pt-12">
              <div>
                  <h4 className="text-sm uppercase text-neutral-500 dark:text-gray-500 mb-4 tracking-widest">{siteConfig.contact.socialTitle}</h4>
                  <div className="flex gap-4">
                      <a href={personalDetails.social.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-100 dark:bg-white/5 rounded-full hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors text-neutral-900 dark:text-white"><Github className="w-5 h-5"/></a>
                      <a href={personalDetails.social.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-100 dark:bg-white/5 rounded-full hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors text-neutral-900 dark:text-white"><Twitter className="w-5 h-5"/></a>
                      <a href={personalDetails.social.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-100 dark:bg-white/5 rounded-full hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors text-neutral-900 dark:text-white"><Linkedin className="w-5 h-5"/></a>
                      <a href={personalDetails.social.instagram} target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-100 dark:bg-white/5 rounded-full hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors text-neutral-900 dark:text-white"><Instagram className="w-5 h-5"/></a>
                  </div>
              </div>
              <div className="md:col-span-1">
                  <h4 className="text-sm uppercase text-neutral-500 dark:text-gray-500 mb-4 tracking-widest">{siteConfig.contact.emailTitle}</h4>
                  <button onClick={() => setIsModalOpen(true)} className="block text-base md:text-lg text-neutral-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all text-left">
                    {personalDetails.email}
                  </button>
                  <a href={`https://${personalDetails.whatsapp}`} className="block text-neutral-600 dark:text-gray-400 mt-1 hover:text-neutral-900 dark:hover:text-white transition-colors">{personalDetails.phone} (WhatsApp)</a>
              </div>
              <div className="md:col-span-2 flex flex-col md:items-end justify-between">
                  <p className="text-sm text-neutral-500 dark:text-gray-600">
                      © {new Date().getFullYear()} {personalDetails.name}.
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-gray-700 mt-2">
                      {siteConfig.contact.copyright}
                  </p>
              </div>
          </div>
        </div>
      </footer>

      {/* Contact Modal Popup */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            ></div>

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-3xl p-8 shadow-2xl border border-neutral-200 dark:border-white/10"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors text-neutral-500 dark:text-gray-400"
              >
                <X className="w-6 h-6" />
              </button>

              <h3 className="text-2xl font-bold mb-2 text-neutral-900 dark:text-white">Get in Touch</h3>
              <p className="text-neutral-600 dark:text-gray-400 mb-6 text-sm">
                Fill out the form below to compose an email.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500 dark:text-gray-500 font-semibold">Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 rounded-lg px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Your Name"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider text-neutral-500 dark:text-gray-500 font-semibold">Email</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 rounded-lg px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                        placeholder="Your Email"
                      />
                   </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-neutral-500 dark:text-gray-500 font-semibold">Subject</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 rounded-lg px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    placeholder="Project Inquiry / Hello"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-neutral-500 dark:text-gray-500 font-semibold">Message</label>
                  <textarea 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-white/10 rounded-lg px-4 py-3 text-neutral-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 rounded-xl transition-colors flex items-center justify-center gap-2 group"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Contact;