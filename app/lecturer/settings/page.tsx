"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import { users } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LecturerSettings() {
  const [user] = useState(users.find((u) => u.role === "lecturer") || users[0])

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar user={user} />

      <div className="flex-1 overflow-auto">
        <main className="p-6">
          <div className="mb-8">
            <div className="flex items-center">
              <div className="mr-4">
                <img src="/images/logo.png" alt="Smart Campus Logo" className="h-16 w-16" />
              </div>
              <div>
                <h1 className="text-2xl font-bold orange-text">SETTINGS</h1>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg p-6">
            <Tabs defaultValue="account">
              <TabsList className="mb-6">
                <TabsTrigger value="account">Account Settings</TabsTrigger>
                <TabsTrigger value="password">Change Password</TabsTrigger>
                <TabsTrigger value="notifications">Notification Preferences</TabsTrigger>
              </TabsList>

              <TabsContent value="account">
                <div className="space-y-6 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <Input value={user.name} readOnly />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Staff ID</label>
                    <Input value={user.id} readOnly />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <Input value={user.email || ""} />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Office Location</label>
                    <Input placeholder="Enter your office location" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Office Hours</label>
                    <Input placeholder="Enter your office hours" />
                  </div>

                  <Button className="bg-black text-white">Save Changes</Button>
                </div>
              </TabsContent>

              <TabsContent value="password">
                <div className="space-y-6 max-w-md">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <Input type="password" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <Input type="password" />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <Input type="password" />
                  </div>

                  <Button className="bg-black text-white">Change Password</Button>
                </div>
              </TabsContent>

              <TabsContent value="notifications">
                <div className="space-y-6 max-w-md">
                  <div className="space-y-4">
                    <h3 className="font-medium">Email Notifications</h3>

                    <div className="flex items-center justify-between">
                      <span>Student Submissions</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <span>Schedule Changes</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <span>Department Announcements</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" checked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>

                  <Button className="bg-black text-white">Save Preferences</Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
