// src/components/Logo.jsx
import logo from "../../../assets/images/logo.svg";


const Logo = ({ size = 36 }) => (
  <div className="flex items-center gap-2">
    <img src={logo} alt="Grenx Consultancy Logo" width={size} height={size} />
    <span className="text-xl sm:text-2xl font-bold text-emerald-400">
      Grenx<span className="text-white">Consultancy</span>
    </span>
  </div>
);

export default Logo;
