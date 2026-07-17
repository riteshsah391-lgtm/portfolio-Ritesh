import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Contact() {
  const { settings, addMessage } = useStore();
  const c = settings.contact;

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save message to localStorage
    addMessage({
      name: name.trim(),
      email: email.trim(),
      service,
      budget,
      details: details.trim(),
    });

    // Show success
    setSubmitted(true);

    // Reset form
    setName('');
    setEmail('');
    setService('');
    setBudget('');
    setDetails('');

    setTimeout(() => setSubmitted(false), 5000);
  };

  // Parse heading into two parts for gradient effect
  const headingParts = c.contactHeading.split(' ');
  const firstHalf = headingParts.slice(0, Math.ceil(headingParts.length / 2)).join(' ');
  const secondHalf = headingParts.slice(Math.ceil(headingParts.length / 2)).join(' ');

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-primary/3 rounded-full blur-[150px]" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-light">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            {firstHalf} <span className="gradient-text">{secondHalf}</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">
            {c.contactSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              { icon: Mail, title: 'Email', value: c.email, subtitle: c.emailSubtitle },
              { icon: Phone, title: 'Phone', value: c.phone, subtitle: c.phoneSubtitle },
              { icon: MapPin, title: 'Location', value: c.location, subtitle: c.locationSubtitle },
              { icon: Clock, title: 'Response Time', value: c.responseTime, subtitle: c.responseSubtitle },
            ].map((info) => (
              <div key={info.title} className="gradient-border p-5 flex items-start gap-4 card-hover">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <info.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-widest mb-1">{info.title}</p>
                  <p className="text-base font-heading font-bold text-text-primary">{info.value}</p>
                  <p className="text-sm text-text-muted mt-0.5">{info.subtitle}</p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="gradient-border p-5">
              <p className="text-sm font-heading font-bold text-text-primary mb-4">Follow Me</p>
              <div className="flex gap-3">
                {['Dribbble', 'Behance', 'Twitter', 'LinkedIn'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-xl bg-navy-700/50 border border-navy-600/50 flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 hover:bg-primary/10 transition-all duration-300 text-xs font-bold"
                  >
                    {social[0]}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="gradient-border p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-text-primary">Message Sent!</h3>
                  <p className="mt-2 text-text-secondary">Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <p className="mt-4 text-sm text-text-muted">You can also email me directly at <span className="text-primary-light">{c.email}</span></p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Service Needed</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300 appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="Thumbnail Design">Thumbnail Design</option>
                      <option value="Instagram Post Design">Instagram Post Design</option>
                      <option value="Facebook Post Design">Facebook Post Design</option>
                      <option value="Video Editing">Video Editing</option>
                      <option value="Brand Identity">Brand Identity</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Budget Range</label>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300 appearance-none"
                    >
                      <option value="">Select budget</option>
                      <option value="$50 - $100">$50 - $100</option>
                      <option value="$100 - $500">$100 - $500</option>
                      <option value="$500 - $1,000">$500 - $1,000</option>
                      <option value="$1,000+">$1,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-2">Project Details</label>
                    <textarea
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      rows={5}
                      placeholder="Tell me about your project, goals, and timeline..."
                      className="w-full px-4 py-3.5 rounded-xl bg-navy-700/50 border border-navy-600/50 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group w-full px-8 py-4 bg-gradient-to-r from-primary to-primary-dark rounded-xl text-white font-semibold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all duration-500 hover:scale-[1.02] flex items-center justify-center gap-3"
                  >
                    Send Message
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
