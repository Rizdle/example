import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { registerValidator } from "../validators/register.validator";

function Register() {
  //////////////รับข้อมูล
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    phone: "",
  });
  const [error, setError] = useState(null);

  //////////////รับข้อมูล สร้าง prev รับข้อมูล
  const hdChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    console.log(name, value);
  };

  ////////////////ส่งข้อมูล hdsubmit ส่งข้อมูล ใส่ในform ไม่ใช่ button
  //////////อย่าลืม import ToastContainer ในหน้า app

  const navigate = useNavigate();
  const hdSubmit = async (evt) => {
    evt.preventDefault();
    setError({});
    ///////////////////////set error เพื่อล้าง
    const result = registerValidator.safeParse(formData);
    if (!result.success) {
      // console.log(result.error.flatten());
      const { fieldErrors } = result.error.flatten();
      // console.log(fieldErrors);
      setError(fieldErrors);
      return;
    }
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        formData,
      );
      console.log("register succesfully", res.data);
      toast.success("ลงทะเบียนสำเร็จ");
      navigate("/post");
    } catch (error) {
      console.log("เกิดข้อผิดพลาด");
      toast.error("ลงทะเบียนผิดพลาด");
    }
  };
  console.log("error", error);

  return (
    <div className="flex justify-center items-center border p-4 min-h-screen ">
      <form
        action="submit"
        className="flex justify-center flex-col gap-y-1 border w-100 p-4 rounded-2xl
         bg-white"
        onSubmit={hdSubmit}
      >
        <h1 className="text-center text-3xl">Register</h1>
        <label htmlFor="">USERNAME:</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          className=" border"
          onChange={hdChange}
        />
        {error?.username && (
          <p className="text-red-500"> {error?.username[0]} </p>
        )}

        <label htmlFor="">PASSWORD:</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          className=" border"
          onChange={hdChange}
        />
        {error?.password && (
          <p className="text-red-500"> {error?.password[0]} </p>
        )}

        <label htmlFor="">EMAIL:</label>
        <input
          type="text"
          name="email"
          value={formData.email}
          className=" border"
          onChange={hdChange}
        />
        {error?.email && <p className="text-red-500"> {error?.email[0]} </p>}
        <label htmlFor="">PHONE:</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          className=" border"
          onChange={hdChange}
        />
        {error?.phone && <p className="text-red-500"> {error?.phone[0]} </p>}
        <br />
        <button className="bg-blue-400 cursor-pointer hover:bg-blue-500 rounded-2xl">
          REGISTER
        </button>
      </form>
    </div>
  );
}

export default Register;
