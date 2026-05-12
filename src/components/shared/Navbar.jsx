'use client'
import { authClient, useSession } from "@/lib/autth-client";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  const {data,isPending} = authClient.useSession()
  console.log(data)

  const handleSignout =async()=>{
  await authClient.signOut()
  window.location.href='/signin'
  }

  return (
    <div className="flex justify-between items-center">
      <ul className="flex gap-2">
        <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/"}>Home</Link>
        </li>
        <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/allDestinations"}>All Destinations</Link>
        </li>
        {/* <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/myBookings"}>My Bookings</Link>
        </li> */}
        {/* <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/admin"}>Admin</Link>
        </li> */}
        <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/destinations"}>Add Destinations</Link>
        </li>
      </ul>

      <ul className="flex gap-2 ">
        <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/profile"}>Profile</Link>
        </li>
        {
          data? <button onClick={handleSignout} className="border px-2 py-1 rounded-2xl cursor-pointer">Signout</button>:<li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/signin"}>Login</Link>
        </li>
        }
        <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/signup"}>Sign Up</Link>
        </li>
        <li className="border px-2 py-1 rounded-2xl cursor-pointer">
          <Link href={"/admin"}>Admin</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
