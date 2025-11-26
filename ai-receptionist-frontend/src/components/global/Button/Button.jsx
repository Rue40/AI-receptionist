// src/components/ui/Button.jsx
import { motion } from "framer-motion";

const Button = ({ children, variant = "primary", onClick, className = "" }) => {
  const baseStyles =
    "px-6 py-2 rounded-2xl font-medium transition-all duration-300 text-sm sm:text-base shadow-md";

  const variants = {
    primary:
      "bg-gradient-to-r from-green-600 to-emerald-500 hover:from-emerald-600 hover:to-green-500 text-white",
    secondary:
      "border border-emerald-400 text-emerald-300 hover:bg-emerald-400 hover:text-black",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export default Button;
