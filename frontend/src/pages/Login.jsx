import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser({ email, mdp });

    const { token, user } = res.data;

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "admin") navigate("/admin");
    if (user.role === "client") navigate("/client");
    if (user.role === "fournisseur") navigate("/fournisseur");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 space-y-4">
      <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="input" />
      <input type="password" onChange={(e) => setMdp(e.target.value)} placeholder="Mot de passe" className="input" />
      <button className="btn">Se connecter</button>
    </form>
  );
}

export default Login;
