"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [step, setStep] = useState(1)
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (!email) {
      setError("Email is required")
      return
    }
    setStep(2)
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Reset failed")
      setStep(3)
    } catch (err: any) {
      setError(err.message || "Something went wrong")
    }
  }

  const handleContinue = () => {
    router.push("/auth/login")
  }

  return (
    <div className="flex flex-col md:flex-row h-screen">
      <div className="w-full md:w-1/3 teal-bg flex flex-col items-center justify-center p-8 md:p-0">
        <div className="relative h-32 w-32 mb-4">
          <Image src="/images/logo.png" alt="Smart Campus Logo" fill className="object-contain" priority />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight text-center">SMART CAMPUS</h1>
      </div>

      <div className="w-full md:w-2/3 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-6 md:space-y-8">
          {step === 1 && (
            <>
              <div className="text-center">
                <h2 className="text-3xl font-bold orange-text">RESET PASSWORD</h2>
              </div>

              <form onSubmit={handleResetRequest} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full bg-black text-white rounded-full">Next</Button>
              </form>
            </>
          )}

          {step === 2 && (
            <>
              <div className="text-center">
                <h2 className="text-3xl font-bold orange-text">CREATE NEW PASSWORD</h2>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">New Password</label>
                  <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                  <Input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full bg-black text-white rounded-full">Reset Password</Button>
              </form>
            </>
          )}

          {step === 3 && (
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center">
                  <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <h2 className="text-3xl font-bold orange-text">Password Changed!</h2>
              <p className="mt-4 text-gray-700">Your password has been updated successfully.</p>
              <Button onClick={handleContinue} className="w-full mt-6 bg-black text-white rounded-full">Login</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
