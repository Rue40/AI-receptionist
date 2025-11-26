import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      className="navbar bg-base-300 shadow-md sticky top-0 z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex-1">
        <a className="btn btn-ghost normal-case text-xl text-primary font-bold">
          AI Receptionist
        </a>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 hidden md:flex">
          <li><a href="#why">Why AI</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#integrations">Integrations</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Mobile dropdown */}
        <div className="dropdown dropdown-end md:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            ☰
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li><a href="#why">Why AI</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#integrations">Integrations</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
