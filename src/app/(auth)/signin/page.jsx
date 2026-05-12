"use client";

import { authClient } from "@/lib/autth-client";
import { redirect } from "next/navigation";
import { useForm } from "react-hook-form";
import { GrGoogle } from "react-icons/gr";

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const {  email, password, } = data;



    const { data: info, error } = await authClient.signIn.email({
      email,
      password,
    });
    if (info) {
      alert("success")
      redirect('/')
    }
  };
const handleGoogleSignIn = async()=>{
  await authClient.signIn.social({
    provider:"google",
    callbackURL:'/'
  })
}
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Create an Account</h1>
      <div className="p-6 border rounded-xl shadow-sm bg-white">
        <form
          className="flex flex-col gap-4 w-80"
          onSubmit={handleSubmit(onSubmit)}
        >
         
         
          <label htmlFor="email">Email</label>
          <input
            className="border p-2 rounded"
            placeholder="Email"
            {...register("email", { required: true })}
          />
          

          <label htmlFor="photo">password</label>
          <input
            name="password"
            type="text"
            placeholder="Enter your password"
            className="border p-2 rounded"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <span className="text-red-500 text-sm">password is required</span>
          )}

          <input
            type="submit"
            className="bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600"
            value="SignIn"
          />
        </form>
          <button onClick={handleGoogleSignIn} className="flex items-center gap-2 justify-center bg-black text-white p-2 rounded-md cursor-pointer hover:bg-gray-700 w-full my-2"><GrGoogle/> Sing in with Google</button>
      </div>
    </div>
  );
};

export default SignIn;
