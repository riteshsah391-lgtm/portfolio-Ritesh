import { motion } from 'framer-motion';
import { Palette, Image, ThumbsUp, Video, MonitorPlay, Layers, Wand2, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Palette, Image, ThumbsUp, Video, MonitorPlay, Layers,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
  const { settings } = useStore();

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/3 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 mb-6">
            <Wand2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary-light">What I Do</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-text-primary">
            Services I <span className="gradient-text">Offer</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-text-secondary text-lg">
            From stunning visuals to cinematic videos — everything your brand needs to stand out.
          </p>
        </motion.div>

        {/* Service cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {settings.services.map((service) => {
            const IconComponent = iconMap[service.iconName] || Palette;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="group gradient-border card-hover p-8 cursor-pointer"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-0.5 mb-6`}>
                  <div className="w-full h-full rounded-[14px] bg-navy-800 flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-primary-light" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-text-primary mb-3 group-hover:text-primary-light transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 text-xs rounded-full bg-navy-700/50 text-text-muted border border-navy-600/50"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Hover arrow */}
                <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">Learn More</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
