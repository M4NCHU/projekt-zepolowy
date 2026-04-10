import { FC, useEffect, useState } from "react";
import ProjectLayout from "../../components/Layout/ProjectLayout";
import Input from "../../components/ui/input";
import axios from "axios";
import { useAuth } from "../../context/UserContext";
import toast from "react-hot-toast";
import { jwtDecode } from "jwt-decode";
import { UzytkownikJWT } from "../../types/UzytkownikTypes";
import { Navigate, useNavigate } from "react-router-dom";

interface LoginProps {}

const Login: FC<LoginProps> = () => {
  const { isLoggedIn, handleSetUser } = useAuth();
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoggedIn()) {
      navigate("/", { replace: true });
    }
  }, [isLoggedIn, navigate]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    switch (name) {
      case "login":
        setLogin(value);
        break;
      case "password":
        setPassword(value);
        break;
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.post(
        "http://localhost:8080/auth/authenticate",
        {
          login,
          password,
        }
      );
      const { data } = response;
      if (data.token) {
        const user = jwtDecode<UzytkownikJWT>(data.token);
        handleSetUser(user, data.token);
        toast.success("Logged in successfully");
      } else {
        throw new Error("No token received");
      }
      setLogin("");
      setPassword("");
      setLoading(false);
    } catch (error) {
      setError("Failed to log in");
      toast.error("Failed to log in. Please check your credentials.");
      console.error("Error during login:", error);
      setLoading(false);
    }
  };

  return (
    <section className="flex justify-center items-center lg:flex-row gap-4 lg:gap-0 w-full">
      <form
        onSubmit={handleSubmit}
        className="p-2 bg-green-900 w-full md:w-[32rem] px-10 py-5 mx-4 lg:mx-12 rounded-lg"
      >
        <h1 className="text-lg font-bold text-white">Zaloguj się</h1>
        <Input
          placeholder="login"
          label="Login"
          name="login"
          value={login}
          onChange={handleInputChange}
        />
        <Input
          placeholder="Hasło"
          label="Password"
          type="password"
          name="password"
          value={password}
          onChange={handleInputChange}
        />
        <button
          type="submit"
          disabled={loading}
          className="p-2 bg-green-500 hover:bg-green-600 mt-4 w-full rounded-lg"
        >
          Zaloguj się
        </button>
        {error && <p className="mt-2 text-red-500">{error}</p>}
      </form>
    </section>
  );
};

export default Login;
