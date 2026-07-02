import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import axios from 'axios';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/services');
        setServices(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching services:', error);
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const getIcon = (iconName) => {
    const IconComponent = Icons[iconName];
    return IconComponent ? <IconComponent size={32} /> : <Icons.Code size={32} />;
  };
  return (
    <section className="py-24 relative bg-[var(--color-bg-navy-light)]/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-gradient">Services</span></h2>
          <div className="w-20 h-1 bg-[var(--color-brand-blue)] mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full text-center text-white">Loading services...</div>
          ) : (
            services.map((service, index) => (
              <motion.div
                key={service._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative h-full bg-[var(--color-bg-navy)]/80 backdrop-blur-sm border border-white/5 p-8 rounded-2xl hover:border-white/10 transition-colors">
                  <div className="text-[var(--color-brand-blue)] mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {getIcon(service.iconName)}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-4">{service.title}</h3>
                  <p className="text-[var(--color-text-gray)] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default Services;
