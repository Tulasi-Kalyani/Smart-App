import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);

      alert("Login Success");
    } catch (err) {
      alert("Login Failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-3xl font-bold mb-5 text-center">
          Smart Finance
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-3 rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <p className="text-center mt-4">
  Don't have an account?
  <Link
    to="/register"
    className="text-blue-600 ml-1"
  >
    Register
  </Link>
</p>
      </div>
    </div>
  );
}

export default Login;