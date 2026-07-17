import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex Rivera',
    role: 'YouTuber • 500K Subs',
    avatar: '🎮',
    text: "PixelCraft's thumbnails literally doubled my click-through rate. The designs are so professional and eye-catching — my channel growth skyrocketed!",
    rating: 5,
  },
  {
    name: 'Sarah Mitchell',
    role: 'Brand Manager',
    avatar: '💼',
    text: "The social media content they created for our brand was absolutely stunning. Our engagement went up 300% in the first month. Incredible work!",
    rating: 5,
  },
  {
    name: 'David Chen',
    role: 'Content Creator',
    avatar: '📸',
    text: "Best video editor I've worked with. The cinematic quality, color grading, and attention to detail is unmatched. Worth every penny!",
    rating: 5,
  },
  {
    name: 'Emily Johnson',
    role: 'Startup Founder',
    avatar: '🚀',
    text: "From logo design to social media — they handled our entire brand identity. The results exceeded all expectations. Truly a creative genius!",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/3 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-medium text-primary-light">Testimonials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            Client <span className="gradient-text">Reviews</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">
            What my clients say about working together.
          </p>
        </motion.div>

        {/* Testimonial card */}
        <div className="relative">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
            className="gradient-border p-8 md:p-12"
          >
            <Quote className="w-12 h-12 text-primary/20 mb-6" />
            <p className="text-xl md:text-2xl text-text-primary leading-relaxed font-body">
              "{testimonials[current].text}"
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl">
                {testimonials[current].avatar}
              </div>
              <div>
                <p className="text-lg font-heading font-bold text-text-primary">{testimonials[current].name}</p>
                <p className="text-sm text-text-muted">{testimonials[current].role}</p>
              </div>
              <div className="ml-auto flex gap-0.5">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-xl bg-navy-700/50 border border-navy-600/50 flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-primary/20 hover:border-primary/30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-primary w-8' : 'bg-navy-600 hover:bg-navy-500'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-xl bg-navy-700/50 border border-navy-600/50 flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-primary/20 hover:border-primary/30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
