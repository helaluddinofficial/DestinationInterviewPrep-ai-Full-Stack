import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Input = ({ type, label, value, onChange, placeholder }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handlePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="input-box flex flex-col justify-center mb-4">
      {label && <label className="mb-2 text-sm font-semibold text-gray-700">{label}</label>}
      <div className="relative">
        <input
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          type={type === "password" ? (showPassword ? "text" : "password") : type}
          className="w-full border text-black border-gray-300 rounded-2xl py-4 px-4 pr-10"
        />
        {type === "password" && (
          <span
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-blue-700"
            onClick={handlePassword}
          >
            {showPassword ? <FaRegEye size={20} /> : <FaRegEyeSlash size={20} />}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
