import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Process() {

  const navigate = useNavigate();

  useEffect(() => {

    const timer = setTimeout(() => {

      navigate("/viewer");

    }, 5000);

    return () => clearTimeout(timer);

  }, []);

  return (

    <div className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">

      {/* Background Glow */}

      <div className="absolute w-[700px] h-[700px] bg-cyan-500/20 blur-3xl rounded-full top-[-200px] left-[-200px]" />

      <div className="absolute w-[700px] h-[700px] bg-purple-500/20 blur-3xl rounded-full bottom-[-200px] right-[-200px]" />

      {/* Content */}

      <div className="relative z-10 flex flex-col items-center">

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "linear"
          }}
          className="w-44 h-44 border-[6px] border-cyan-400 border-t-transparent rounded-full shadow-[0_0_60px_rgba(34,211,238,0.7)]"
        />

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-6xl font-black text-white mt-14 text-center"
        >
          Generating
          <span className="text-cyan-400"> 3D Reconstruction</span>
        </motion.h1>

        <motion.p
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
          className="text-gray-400 text-2xl mt-8 text-center"
        >
          AI depth estimation and neural mesh generation in progress...
        </motion.p>

      </div>

    </div>
  );
}