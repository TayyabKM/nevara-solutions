"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Modal from "@/components/Modal"; 

// Testimonial Data (You can dynamically fetch this)
const testimonial = {
  name: "Mr. Aslam Sharif",
  company: "Qibla Schools",
  feedback:
    "Nevara Solutions has been instrumental in transforming our online presence. Their innovative approach, seamless communication, and dedication to delivering top-tier solutions have made a significant impact on our school's digital growth. Highly recommended!",
};

export default function TestimonialCTA() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative w-full py-20 px-6 md:px-12 lg:px-24 text-center">
      {/* ✅ Section Heading */}
      <motion.h2
        className="display text-[clamp(32px,4.4vw,60px)] text-center mb-16 text-ink"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        Let&apos;s Team Up and <span className="text-gradient">Build Software </span> that makes <span className="text-gradient">History!</span>
      </motion.h2>

      {/* ✅ Testimonial Card */}
      <motion.div
        className="mt-12 bg-soft p-6 md:p-8 rounded-2xl max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* ⭐ Client Testimonial */}
        <div className="text-left">
          <p className="text-lg text-ink">&quot;{testimonial.feedback}&quot;</p>
          <p className="mt-3 font-bold text-muted">{testimonial.name}</p>
          <p className="text-sm text-muted">{testimonial.company}</p>
        </div>
      </motion.div>

      {/* ✅ CTA Button (Opens Modal) */}
      <motion.button
        className="px-6 py-3 text-white bg-nevara text-sm sm:text-base
          rounded-lg hover:opacity-90 transition-all duration-300 mt-12"
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setModalOpen(true)}
      >
        Let&apos;s Innovate Together!
      </motion.button>

      {/* ✅ Modal Component */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
