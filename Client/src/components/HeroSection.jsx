import { BookOpen, Brain, MessageCircle, Clipboard } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: <BookOpen size={24} />, title: "Smart Notes" },
  { icon: <MessageCircle size={24} />, title: "AI Chat" },
  { icon: <Brain size={24} />, title: "Flashcards" },
  { icon: <Clipboard size={24} />, title: "Quiz" },
];

export default function HeroSection() {
  return (
    <div className="relative hidden lg:flex flex-col justify-center h-full overflow-hidden px-10 py-8">

      
      <motion.div
        className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-cyan-500/30 blur-[100px]"
        animate={{
          x: [0, 150, -80, 0],
          y: [0, 100, -50, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      
      <motion.div
        className="absolute -bottom-32 -right-32 w-[380px] h-[380px] rounded-full bg-purple-600/30 blur-[100px]"
        animate={{
          x: [0, -150, 60, 0],
          y: [0, -120, 80, 0],
          scale: [1, 0.9, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full bg-blue-500/25 blur-[90px]"
        animate={{
          x: [-100, 100, -100],
          y: [-50, 80, -50],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 w-[600px] h-[600px] border border-cyan-400/10 rounded-full"
        style={{ x: "-50%", y: "-50%" }}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
        }}
      />


      {[...Array(18)].map((_, index) => (
        <motion.div
          key={index}
          className="absolute w-2 h-2 rounded-full bg-white/60"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}


      <div className="relative z-10">

        <h1 className="text-5xl font-bold text-white leading-tight">
          Learn Smarter
        </h1>

        <h1 className="text-5xl font-bold text-cyan-400 mb-5">
          with AI
        </h1>

        <p className="text-gray-300 text-lg max-w-md">
          Your personal AI companion for quizzes, notes,
          flashcards and learning.
        </p>

        <div className="grid grid-cols-2 gap-4 mt-10">

          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-5 hover:bg-white/20 transition duration-300"
            >
              <div className="text-cyan-400">
                {item.icon}
              </div>

              <p className="text-white mt-4 font-semibold">
                {item.title}
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}