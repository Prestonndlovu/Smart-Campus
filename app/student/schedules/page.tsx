"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import { users, classes } from "@/lib/data"

export default function StudentSchedules() {
  const [user] = useState(users.find((u) => u.role === "student") || users[1])

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <Sidebar user={user} />

      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <main className="p-4 md:p-6">
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center">
              <div className="flex items-center justify-center md:justify-start mb-4 md:mb-0 md:mr-4">
                <img
                  src="/images/logo-black.png"
                  alt="Smart Campus Logo"
                  className="h-16 w-16 md:h-24 md:w-24 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold orange-text text-center md:text-left">CLASS SCHEDULES</h1>
              </div>
            </div>
          </div>

          <div className="bg-white shadow rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class 1
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Auditorium
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class 2
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Auditorium
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class 3
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Auditorium
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {classes.map((classItem, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.date.substring(5)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{classItem.moduleCode}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{classItem.class1.time}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class1.auditorium}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class2 ? classItem.moduleCode : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class2 ? classItem.class2.time : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class2 ? classItem.class2.auditorium : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class3 ? classItem.moduleCode : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class3 ? classItem.class3.time : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classItem.class3 ? classItem.class3.auditorium : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
