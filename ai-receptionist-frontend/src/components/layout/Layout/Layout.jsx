import { motion } from "framer-motion";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-base-200 text-base-content">
     <Navbar />

      <motion.main
        className="flex-grow container mx-auto px-4 md:px-8 pt-24" // add pt-24 to offset fixed navbar height
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        {children}
      </motion.main>

      <Footer />
    </div>
  );
};

export default Layout;