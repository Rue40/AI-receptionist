import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "./components/layout/Layout/Layout";
import LandingPage from "./pages/LandingPage/LandingPage";
import ContactPage from "./pages/ContactUsPage/ContactPage";


console.log("✅ App.jsx loaded");

const App = () => {
  console.log("🟢 App component rendering...");

  return (
    <Layout>
      {console.log("🟣 Layout mounted")}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="min-h-screen bg-base-200 text-base-content"
      >
        {console.log("🟠 Motion wrapper active")}
        <Routes>
          {console.log("⚪ Routes mounted")}
          <Route path="/" element={<LandingPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </motion.div>
    </Layout>
  );
};

export default App;
