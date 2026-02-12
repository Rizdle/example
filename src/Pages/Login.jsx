import axios from "axios";
import { useState } from "react";
import useUserStore from "../stores/userstore";
import { useNavigate } from "react-router";

function Login() {
  const [formLogin, setFormLogin] = useState({
    username: "",
    password: "",
  });

  const setUser = useUserStore((state) => state.setUser);
  const setToken = useUserStore((state) => state.setToken);
  const navigate = useNavigate();

  const hdChange = (e) => {
    const { name, value } = e.target;
    setFormLogin((prv) => ({ ...prv, [name]: value }));
  };

  const hdSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post("https://dummyjson.com/auth/login", formLogin);
    console.log(res.data);
    const { image, lastName, firstName, username, email, accessToken } =
      res.data;
    setUser({ image, lastName, firstName, username, email });
    setToken(accessToken);
    navigate("/profile");
  };

  return (
    <div className="flex justify-center items-center border p-4 min-h-screen ">
      <form
        onSubmit={hdSubmit}
        className="flex justify-center flex-col gap-y-1 border w-100 p-4 rounded-2xl
         bg-white"
      >
        <h1 className="text-center text-3xl">Register</h1>
        <label htmlFor="">USERNAME:</label>
        <input
          type="text"
          name="username"
          className=" border"
          onChange={hdChange}
          value={formLogin.username}
        />

        <label htmlFor="">PASSWORD:</label>
        <input
          type="password"
          name="password"
          className=" border"
          onChange={hdChange}
          value={formLogin.password}
        />

        <br />
        <button className="bg-blue-400 cursor-pointer hover:bg-blue-500 rounded-2xl">
          LOGIN
        </button>
      </form>
    </div>
  );
}

export default Login;
