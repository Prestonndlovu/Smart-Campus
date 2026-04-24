"use client"

import { useEffect, useState } from "react"
import Sidebar from "@/components/sidebar"
import { modules } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import InboxButton from "@/components/inbox-button"
import LecturerSidebar from "@/components/sidebars/LecturerSidebar"

export default function LecturerDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userId = localStorage.getItem("loggedInUserId");
    if (!userId) return;

    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${userId}`);
        const data = await res.json();
        setUser(data);
      } catch (err) {
        console.error("Failed to fetch lecturer data", err);
      }
    };

    fetchUser();
  }, []);

  const handleNotifyClick = () => {
    router.push("/lecturer/announcements")
  }

  if (!user) return <div className="p-6 text-gray-600">Loading lecturer info...</div>

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <LecturerSidebar user={user} />

      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <main className="p-4 md:p-6">
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col md:flex-row md:items-center mb-4 md:mb-0">
                <div className="flex items-center justify-center md:justify-start mb-4 md:mb-0 md:mr-4">
                  <img
                    src="/images/logo-black.png"
                    alt="Smart Campus Logo"
                    className="h-30 w-30 :h-24 md:w-24 object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold orange-text text-center md:text-left">OVERVIEW</h1>

                  <div className="mt-2 text-sm text-gray-600 flex flex-wrap gap-x-6 gap-y-1">
                    <p><span className="font-semibold">Lecturer:</span> {user.firstName} {user.surname}</p>
                    <p><span className="font-semibold">Lecturer ID:</span> {user.lecturerId}</p>
                    <p><span className="font-semibold">Course:</span> {user.course}</p>
                    <p><span className="font-semibold">Year:</span> {user.year}</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 md:static">
                <InboxButton userId={user.id} />
              </div>
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            {user.course && (
              <div className="bg-white shadow rounded-lg p-4 md:p-6">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div className="mb-4 md:mb-0">
                    <h2 className="text-base md:text-lg font-semibold">
                      MODULE: {user.course} ({user.year})
                    </h2>
                  </div>
                  <Button className="bg-green-800 hover:bg-green-700 w-full md:w-auto" onClick={handleNotifyClick}>
                    Notify Students
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold">TOTAL STUDENTS: -</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <p>GROUP A: -</p>
                      <p>GROUP B: -</p>
                      <p>GROUP C: -</p>
                      <p>GROUP D: -</p>
                      <p>GROUP E: -</p>
                      <p>GROUP F: -</p>
                      <p>GROUP G: -</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!user.course && (
              <div className="bg-white shadow rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-lg font-semibold">MODULE:</h2>
                  </div>
                  <Button disabled className="bg-gray-400 cursor-not-allowed w-full md:w-auto">
                    Notify Students
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-semibold">TOTAL STUDENTS: -</p>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <p>GROUP A: -</p>
                      <p>GROUP B: -</p>
                      <p>GROUP C: -</p>
                      <p>GROUP D: -</p>
                      <p>GROUP E: -</p>
                      <p>GROUP F: -</p>
                      <p>GROUP G: -</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
