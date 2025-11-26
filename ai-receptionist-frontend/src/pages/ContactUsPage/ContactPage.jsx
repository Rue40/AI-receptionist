// src/pages/ContactUsPage/ContactPage.jsx
import { motion } from "framer-motion";
import ContactSection from "./sections/ContactSection";
//import LeadListSection from "./sections/LeadListSection";

const ContactPage = () => {
  return (
    <motion.div
      className="flex flex-col gap-12 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <ContactSection />
   
    </motion.div>
  );
};

export default ContactPage;
