import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useRegisterUserMutation } from "../redux/features/auth/authApi";
import { useState } from "react";

const Register = () => {
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [registerUser, { isLoading }] = useRegisterUserMutation();

  const onSubmit = async (data) => {
    try {
      const response = await registerUser(data).unwrap();

      alert("Register successful");

      navigate("/login");

      console.log(response);
    } catch (error) {
      setMessage(error?.data?.message || "Register failed!");
      console.log("Register failed: ", error);
    }
  };
  return (
    <section className="h-screen flex items-center justify-center p-2">
      <div className="shadow bg-white p-8 max-w-sm mx-auto">
        <h2 className="text-2xl font-semibold pt-5">Please Sign Up!</h2>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-3 max-w-sm mx-auto pt-6"
        >
          <input
            {...register("username", { required: true })}
            type="text"
            placeholder="User Name"
            className="w-full bg-gray-100 focus:outline-none px-5 py-3"
          />
          {errors.username && (
            <p className="text-red-500">User name is required</p>
          )}
          <input
            {...register("email", { required: true })}
            type="email"
            placeholder="Email"
            className="w-full bg-gray-100 focus:outline-none px-5 py-3"
          />
          {errors.email && <p className="text-red-500">Email is required</p>}
          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Password"
            className="w-full bg-gray-100 focus:outline-none px-5 py-3"
          />

          {errors.password && (
            <p className="text-red-500">Password is required</p>
          )}

          {message && <p className="text-center text-red-500">{message}</p>}

          <button className="w-full mt-5 bg-primary hover:bg-primary/90 text-white font-medium py-3 rounded-md">
            Register
          </button>
        </form>
        <div className="my-5 italic text-sm text-center">
          Have an account?
          <Link
            to="/login"
            className="text-red-700 px-1 underline cursor-pointer"
          >
            Please Login
          </Link>
          here.
        </div>
      </div>
    </section>
  );
};

export default Register;
