import { useForm } from "react-hook-form";
import { api } from "../lib/api";
import { setToken } from "../lib/auth";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    try {
      const res = await api.post("/auth/login", data);
      setToken(res.data.token);
      toast.success("Login successful");
      navigate("/enquiries");
    } catch {
      toast.error("Invalid credentials");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-sm mx-auto mt-20 space-y-4"
    >
      <h2 className="text-2xl font-bold">Admin Login</h2>

      <input
        {...register("email")}
        placeholder="Email"
        className="border p-2 w-full"
      />
      <input
        {...register("password")}
        type="password"
        placeholder="Password"
        className="border p-2 w-full"
      />

      <button className="bg-blue-600 text-white w-full py-2 rounded">
        Login
      </button>
    </form>
  );
};

export default Login;
