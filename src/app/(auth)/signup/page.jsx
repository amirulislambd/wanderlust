"use client";

import { authClient } from "@/lib/autth-client";
import { ResponseImgBb } from "@/lib/dataFetching";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { GrGoogle } from "react-icons/gr";

const Signup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const photo = watch("photo");

  const onSubmit = async (data) => {
    const { name, email, password, photo } = data;
    const imageFile = data.photo[0];
    let photoUrl = ''
    if(imageFile){
      const imgBbRes = await ResponseImgBb(imageFile);
      if(imgBbRes.success){
        photoUrl = imgBbRes.data.display_url;
      }else{
        console.error("ImgBB Error:", imgBbRes);
          return alert("Image upload failed!");
      }
    }
    const formData = new FormData();
    formData.append("image", imageFile);

    const { data: info, error } = await authClient.signUp.email({
      name,
      email,
      password,
      image:photoUrl
    });
    if (info) {
      alert("success");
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
      <div className="rounded-full w-[100xp] h-[100px]">
        {photo && photo[0] && (
          <Image
            width={100}
            height={100}
            src={URL.createObjectURL(photo[0])}
            alt="user-photo"
            className="rounded-full w-[100xp] h-[100px] border-2 border-blue-500 shadow-2xl shadow-blue-500"
          />
        )}
      </div>
      <h1 className="text-2xl font-bold mb-6">Create an Account</h1>
      <div className="p-6 border rounded-xl shadow-sm bg-white">
        <form
          className="flex flex-col gap-4 w-80"
          onSubmit={handleSubmit(onSubmit)}
        >
          <label htmlFor="name">Name</label>
          <input
            className="border p-2 rounded"
            placeholder="name"
            {...register("name", { required: true })}
          />
          {errors.name && (
            <span className="text-red-500 text-sm">Username is required</span>
          )}
          <label htmlFor="email">Email</label>
          <input
            className="border p-2 rounded"
            placeholder="Email"
            {...register("email", { required: true })}
          />
          <label htmlFor="photo">Photo</label>
          <input
            name="photo"
            type="file"
            className="border p-2 rounded"
            {...register("photo")}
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
            value="Signup"
          />
        </form>
          <button onClick={handleGoogleSignIn} className="flex items-center gap-2 justify-center bg-black text-white p-2 rounded-md cursor-pointer hover:bg-gray-700 w-full my-2"><GrGoogle/> Sing Up with Google</button>
      </div>
    </div>
  );
};

export default Signup;
