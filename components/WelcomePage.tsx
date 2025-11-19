
import React from 'react';
// FIX: Import Variants type from framer-motion to fix type inference issue.
import { motion, Variants } from 'framer-motion';

interface WelcomePageProps {
  onProceed: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onProceed }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--x', `${x}px`);
    e.currentTarget.style.setProperty('--y', `${y}px`);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-gray-950 p-4 text-center">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-black to-indigo-900/50 opacity-75"></div>
      <motion.div
        className="absolute w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-40"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
          rotate: [0, 0, 360],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-40"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "mirror", delay: 5 }}
      />
      
      <main className="relative z-10 flex flex-col items-center justify-center h-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="bg-black/40 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20"
        >
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
            MSDGS Buddy
          </motion.h1>
          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-semibold text-purple-300 mb-6">
            Your AI-Powered Parent Assistant
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-300 max-w-xl mx-auto mb-8">
            Get instant answers to your questions about admissions, facilities, academics, and more.
          </motion.p>
          <motion.div variants={itemVariants}>
            <button
              onClick={onProceed}
              onMouseMove={handleButtonMouseMove}
              className="btn-liquid px-8 py-3 bg-purple-500 text-slate-900 font-bold rounded-full shadow-lg shadow-purple-500/50"
            >
              Proceed to Login
            </button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default WelcomePage;