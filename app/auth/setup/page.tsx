"use client"

import React, { useEffect, useState } from "react"
import { auth } from "@/lib/firebase"
import { updatePassword } from "firebase/auth"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"


export default function SetupAccountPage() {
  const [userId, setUserId] = useState("")
  const [password, setPassword] = useState("")
  const [step, setStep] = useState(1)
  const router = useRouter()
  const [confirmPassword, setConfirmPassword] = useState("")
  const [firebaseUid, setFirebaseUid] = useState("")
  const [mongoUser, setMongoUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()
  const urlUserId = searchParams.get("id")


  const handleActivate = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
  
    if (password !== confirmPassword) {
      alert("Passwords do not match.")
      return
    }
  
    try {
      console.log("🔍 Submitting new password for ID:", urlUserId)

      const res = await fetch(`/api/users/${urlUserId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword: password })
      })
  
      const data = await res.json()
  
      if (!res.ok) {
        throw new Error(data.error || "Password update failed")
      }
  
      alert("Password updated successfully!")
  
      // Redirect based on role
      if (mongoUser.role === "admin") {
        router.push("/admin/dashboard")
      } else if (mongoUser.role === "lecturer") {
        router.push("/lecturer/dashboard")
      } else {
        router.push("/student/dashboard")
      }
    } catch (err) {
      console.error("Password update failed:", err)
      alert("Something went wrong. Try again.")
      router.push("/auth/login")
    }
  }
  
  
  const handleContinue = () => {
    router.push("/auth/login")
  }
  useEffect(() => {
    const fetchMongoUser = async () => {
      if (!urlUserId) {
        console.error("❌ No user ID in URL!");
        return;
      }
  
      try {
        const res = await fetch(`/api/users/${urlUserId}`);
        if (!res.ok) throw new Error("User not found");
  
        const data = await res.json();
        console.log("✅ Mongo user fetched:", data);
  
        setMongoUser(data);
        setUserId(data.userId || data._id); // fallback to _id
        setStep(2);
      } catch (error) {
        console.error("❌ Activation error:", error);
        alert("Something went wrong. Please contact support.");
      } finally {
        setLoading(false);
      }
    };
  
    fetchMongoUser();
  }, [urlUserId]);
  
  

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="w-full md:w-1/3 teal-bg flex flex-col items-center justify-center p-8 md:p-0">
        <div className="relative h-32 w-32 md:h-64 md:w-64 mb-4">
          <Image src="/images/logo.png" alt="Smart Campus Logo" fill className="object-contain" priority />
        </div>
      </div>

      <div className="w-full md:w-2/3 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 md:space-y-8">
          {step === 1 && (
            <>
              <div className="text-center">
                <h2 className="text-3xl font-bold orange-text">SETUP ACCOUNT</h2>
                <p className="mt-4 text-gray-500">Initiate Account</p>
              </div>

              <form onSubmit={handleActivate} className="mt-8 space-y-6">
                <div className="space-y-6">
                  <div>
                    <label htmlFor="userId" className="block text-sm font-medium text-gray-700">
                      User ID
                    </label>
                    <Input
                      id="userId"
                      type="text"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    
                  </div>
                </div>

                <Button type="submit" className="w-full bg-black hover:bg-gray-800 text-white rounded-full">
                  ACTIVATE PROFILE
                </Button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center">
                <h2 className="text-3xl font-bold orange-text">SETUP ACCOUNT</h2>
                <p className="mt-4 text-gray-500">Setup your password</p>
              </div>

              <form onSubmit={handleSetPassword} className="mt-8 space-y-6">
                <div className="space-y-6">
                  <div>
                    <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                      New Password
                    </label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                      Confirm Password
                    </label>
                    <Input id="confirmPassword" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1" />
                  </div>
                </div>

                <Button type="submit" className="w-full bg-black hover:bg-gray-800 text-white rounded-full">
                  SET PASSWORD
                </Button>
              </form>
            </>
          )}

          {step === 3 && (
            <>
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-10 w-10 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <h2 className="text-3xl font-bold orange-text">PASSWORD CHANGED!</h2>
                <p className="mt-4 text-gray-700">Your password has been changed successfully.</p>
              </div>

              <div className="mt-8">
                <Button onClick={handleContinue} className="w-full bg-black hover:bg-gray-800 text-white rounded-full">
                  LOGIN
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
