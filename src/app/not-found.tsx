"use client";

import { motion } from "motion/react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-white to-green-50 text-green-900 px-4">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-6xl md:text-8xl font-bold mb-4"
      >
        404
      </motion.h1>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="text-2xl md:text-3xl font-semibold mb-6 text-center"
      >
        Page Not Found
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        className="text-lg text-green-700 mb-8 text-center max-w-md"
      >
        Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been
        moved or deleted.
      </motion.p>
      <motion.a
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        href="/"
        className="px-6 py-3 bg-green-600 text-white rounded-full text-lg font-medium hover:bg-green-700 transition-colors shadow-lg"
      >
        Go back to Homepage
      </motion.a>
    </div>
  );
}
