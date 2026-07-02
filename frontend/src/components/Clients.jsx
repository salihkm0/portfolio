import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import axios from 'axios';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await axios.get('http://localhost:5001/api/clients');
        setClients(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching clients:', err);
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  return (
    <section id="clients" className="py-24 relative bg-[var(--color-bg-navy)]">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)]">Testimonials</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] mx-auto rounded-full" />
        </motion.div>

        {loading ? (
          <div className="text-center text-white">Loading testimonials...</div>
        ) : clients.length === 0 ? (
          <div className="text-center text-gray-400">No testimonials found.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={client._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-8 rounded-2xl border border-white/5 relative group hover:border-[var(--color-brand-blue)]/30 transition-all"
              >
                <Quote className="absolute top-6 right-6 text-[var(--color-brand-blue)]/20 group-hover:text-[var(--color-brand-blue)]/40 transition-colors" size={40} />
                <div className="w-12 h-12 rounded-full bg-[var(--color-brand-purple)]/20 flex items-center justify-center text-[var(--color-brand-purple)] font-bold mb-6">
                  {client.logoText || client.name.charAt(0)}
                </div>
                <p className="text-[var(--color-text-gray)] italic mb-6 leading-relaxed">
                  "{client.description}"
                </p>
                <div>
                  <h4 className="text-white font-bold">{client.name}</h4>
                  <span className="text-[var(--color-brand-blue)] text-sm">{client.project}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Clients;
