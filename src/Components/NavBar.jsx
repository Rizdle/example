import React from "react";
import { NavLink } from "react-router";

function NavBar() {
  return (
    <div className="bg-blue-500 h-[50px] gap flex items-center justify-center gap-x-12 ">
      <div className="w-30 border flex items-center justify-center font-bold">
        <NavLink to="/">Home</NavLink>
      </div>
      <div className="w-30  border flex items-center justify-center font-bold">
        <NavLink to="register">Register</NavLink>
      </div>
      <div className="w-30  border flex items-center justify-center font-bold">
        <NavLink to="post">Post</NavLink>
      </div>
      <div className="w-30  border flex items-center justify-center font-bold">
        <NavLink to="login">LOGIN</NavLink>
      </div>
      <div className="w-30  border flex items-center justify-center font-bold">
        <NavLink to="profile">Profile</NavLink>
      </div>
      <div className="w-30  border flex items-center justify-center font-bold">
        <NavLink to="token">Token</NavLink>
      </div>
    </div>
  );
}

export default NavBar;
