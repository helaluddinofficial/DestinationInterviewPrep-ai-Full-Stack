import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import Input from "./Input";



const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password) {
      setError("Please enter password.");
      return;
    }
    setError("");

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });
      const { token } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong");
      }
    }
  };

  return (
    <div className="w-[90vw] md:w-[33vw] p-7 justify-center flex flex-col">
      <h2 className="text-2xl lg:text-3xl font-semibold">
        Welcome Back to Log In
      </h2>
      <p className="text-xs text-gray-600 mt-4 mb-6">
        Please enter your email and password to access your account
      </p>

      <form onSubmit={handleLogin}>
        <Input
          type="text"
          label="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        <Input
          type="password"
          label="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <button type="submit" className="mt-4 bg-blue-600 text-white py-2 rounded">
          Login
        </button>
      </form>

      <p className="mt-4 text-sm">
        Don’t have an account?{" "}
        <button onClick={() => navigate("/signup")} className="text-blue-500 underline">
          Register
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
