"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center gradient-bg text-white">
      <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold"
      >
        Nguyễn Phi Hùng
      </motion.h1>

      <motion.p
        className="mt-4 text-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Frontend Developer | UI Designer
      </motion.p>

      <div className="mt-6 flex gap-4">
        <button className="px-6 py-2 bg-white text-black rounded-xl">
          View Projects
        </button>
        <button className="px-6 py-2 border rounded-xl">
          Contact
        </button>
      </div>
    </section>
  );
}