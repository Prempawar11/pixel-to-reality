import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {

  const navigate = useNavigate();

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    localStorage.setItem("image", imageUrl);

    navigate("/process");
  };

  return (

    <div className="relative min-h-screen bg-black overflow-hidden flex items-center justify-center">

      {/* Background Glow */}

      <div className="absolute w-[700px] h-[700px] bg-cyan-500/20 blur-3xl rounded-full top-[-200px] left-[-200px]" />

      <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-3xl rounded-full bottom-[-200px] right-[-200px]" />

      {/* Main Content */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-16 shadow-2xl flex flex-col items-center max-w-4xl"
      >

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-7xl font-black text-white text-center leading-tight"
        >
          Pixel to
          <span className="text-cyan-400"> Reality</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-400 text-center text-xl mt-8 max-w-2xl"
        >
          Transform 2D images into immersive AI-generated 3D experiences using advanced reconstruction technology.
        </motion.p>

        <motion.label
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 0px 40px rgba(34,211,238,0.8)"
          }}
          whileTap={{ scale: 0.95 }}
          className="mt-14 cursor-pointer bg-cyan-400 text-black px-12 py-5 rounded-2xl text-2xl font-bold transition-all"
        >

          Upload Image

          <input
            type="file"
            hidden
            onChange={handleImage}
          />

        </motion.label>

      </motion.div>

    </div>
  );
}