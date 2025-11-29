"use client";
import React, { useState } from "react";
import { loginScehma } from "./schema/login-schema";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [errors, setError] = useState<{ email?: string; password?: string }>(
    {}
  );

  const handelSubmit = async () => {
    const res = loginScehma.safeParse({ email, password });
    if (!res.success) {
      res.error.issues.forEach((err) => {
        setError((prev) => ({ ...prev, [err.path[0]]: err.message }));
      });
      return;
    }
    // const credentialsRes = await signIn("credentials", {
    //   email,
    //   password,
    //   redirect: false,
    // });
    // console.log(credentialsRes)
    router.push("/");
  };
  return (
    <div className=" flex-col w-full h-[100vh] flex justify-center items-center bg-white-100 gap-5; p-10;">
      <h1 className="text-4xl">Login</h1>
      <div className="flex flex-col gap-5 bg-white p-10 rounded-lg shadow-lg mt-2">
        <input
          type="email"
          placeholder="mohdrehanali40@gmail.com"
          className="bg-gray-200 p-2"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
        {errors.email && <p className="text-red-500">{errors.email}</p>}
        <input
          type="password"
          placeholder="Password"
          className="bg-gray-200 p-2"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          value={password}
        />
        {errors.password && <p className="text-red-500">{errors.password}</p>}
        <button className="bg-green-400" onClick={handelSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
