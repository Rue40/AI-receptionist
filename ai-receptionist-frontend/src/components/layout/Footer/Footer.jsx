// src/components/Footer.jsx
import Logo from "../../global/Logo/Logo";


const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 mt-20 border-t border-emerald-700/30">
      <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Logo size={40} />
          <p className="mt-3 text-sm text-gray-500">
            Grenx Consultancy — Kenya’s startup innovator in AI and automation.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Contact</h3>
          <p className="text-sm">
            📍 Nairobi, Kenya <br />
            📞 +254 740 699 978 <br />
            ✉️ info@grenxconsultancy.com
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#about" className="hover:text-emerald-400">About Us</a></li>
            <li><a href="#pricing" className="hover:text-emerald-400">Pricing</a></li>
            <li><a href="#contact" className="hover:text-emerald-400">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Social</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-emerald-400">LinkedIn</a></li>
            <li><a href="#" className="hover:text-emerald-400">Twitter</a></li>
            <li><a href="#" className="hover:text-emerald-400">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-800/30 mt-10 pt-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Grenx Consultancy — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
