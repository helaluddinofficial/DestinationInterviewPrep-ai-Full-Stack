import { useState } from "react";
import Input from "./Input";

const SignUpForm = () => {
  const [email, setEmail] = useState("");
  
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    
  };

  return (
    <div className="w-[90vw] md:w-[33vw] p-7 justify-center flex flex-col">
      <form onSubmit={handleSignUp}>
       

        <Input
          type="text"
          label="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter  Name"
        />

        <Input
          type="text"
          label="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter Email"
        />

        <Input
          type="password"
          label="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Password"
        />

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default SignUpForm;
