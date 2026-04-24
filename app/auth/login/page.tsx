"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Login Response Data:", data);

      if (!res.ok) throw new Error(data.error || "Login failed");

      // ✅ Save required info to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("loggedInUserId", data.userId); // ✅ Required for dashboard

      // ✅ Handle first-time setup
      if (data.defaultPassword) {
        if (!data.userId) {
          alert("Missing user ID from server. Please contact support.");
          return;
        }

        router.push(`/auth/setup?id=${data.userId}`);
        return;
      }

      // ✅ Role-based redirection
      if (data.role === "admin") {
        router.push("/admin/dashboard");
      } else if (data.role === "lecturer") {
        router.push("/lecturer/dashboard");
      } else if (data.role === "student") {
        router.push("/student/dashboard");
      } else {
        alert("Unknown role. Please contact support.");
      }

    } catch (err: any) {
      console.error("Login error:", err);
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="w-full md:w-1/3 teal-bg flex flex-col items-center justify-center p-8 md:p-0">
        <div className="relative h-32 w-32 md:h-64 md:w-64 mb-4">
          <Image src="/images/logo.png" alt="Smart Campus Logo" fill className="object-contain" priority />
        </div>
      </div>

      <div className="w-full md:w-2/3 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 md:space-y-8">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold orange-text">SIGN IN</h2>
            <p className="mt-4 text-gray-500">Enter your user ID and password</p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 md:mt-8 space-y-4 md:space-y-6">
            <div className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <Link href="/auth/forgot-password" className="text-sm orange-text hover:underline">
                    Forgot password?
                  </Link>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1"
                />
              </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button type="submit" className="w-full bg-black hover:bg-gray-800 text-white rounded-full">
              LOGIN
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
