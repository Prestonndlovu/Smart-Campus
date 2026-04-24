"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/sidebar";
import { format } from "date-fns";
import InboxButton from "@/components/inbox-button";
import { Eye } from "lucide-react";
import StudentSidebar from "@/components/sidebars/StudentSidebar";

const normalizeText = (text: string) =>
  text.toLowerCase().replace(/\s+/g, "-").trim();

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [timetables, setTimetables] = useState<any[]>([]);
  const [isClient, setIsClient] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<string | null>(null);

  const currentDate = new Date();
  const formattedDate = format(currentDate, "dd-MM-yyyy");

  useEffect(() => {
    setIsClient(true);
    const userId = localStorage.getItem("loggedInUserId");
    if (!userId) return;

    const fetchUser = async () => {
      try {
        const res = await fetch(`/api/users/${userId}`);
        const data = await res.json();
        console.log(data)
        if (res.ok) {
          setUser(data);
        } else {
          console.error("User fetch failed:", data);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };

    fetchUser();

    const fetchCourses = async () => {
      try {
        const res = await fetch("/api/courses");
        const data = await res.json();
        setCourses(data);
      } catch (error) {
        console.error("Failed to fetch courses", error);
      }
    };

    fetchCourses();
  }, []);

useEffect(() => {
  if (!user || courses.length === 0) return;

  const fetchAnnouncements = async () => {
    try {
      const res = await fetch("/api/announcements");
      const data = await res.json();

      if (data.success && Array.isArray(data.announcements)) {
        const filterText = normalizeText(user.course || "");

        const updatedAnnouncements = data.announcements.map((announcement: any) => {
          return {
            ...announcement,
            courseName: announcement.course, // assuming announcement.course is "Computer Science"
          };
        });

        const filtered = updatedAnnouncements.filter(
          (a: any) => normalizeText(a.courseName) === filterText
        );

        console.log("🔍 Normalized user.course:", filterText);
        console.log("✅ Filtered Announcements:", filtered);

        setAnnouncements(filtered);
      }
    } catch (error) {
      console.error("Failed to fetch announcements", error);
    }
  };

  fetchAnnouncements();
}, [user, courses.length]);
 // ✅ use .length to prevent object reference issues


useEffect(() => {
  const fetchTimetables = async () => {
    try {
      const res = await fetch("/api/timetables");
      const data = await res.json();

      if (data && Array.isArray(data.timetables)) {
        const filterText = normalizeText(user?.course || "");

        const filtered = data.timetables.filter(
          (t: any) => normalizeText(t.course) === filterText
        );

        console.log("✅ Filtered Timetables:", filtered);
        setTimetables(filtered);
      } else {
        console.error("Timetables data is not in the expected format", data);
      }
    } catch (error) {
      console.error("Failed to fetch timetables", error);
    }
  };

  if (user) {
    fetchTimetables();
  }
}, [user]);


  const handleViewMessage = (message: string) => {
    setSelectedAnnouncement(message);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAnnouncement(null);
  };

  const downloadAnnouncementFile = async (id: string) => {
    try {
      const res = await fetch(`/api/announcements/${id}/file`);
      if (!res.ok) throw new Error("Failed to download file");

      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `announcement_${id}.pdf`;
      link.click();
    } catch (error) {
      console.error("Download error:", error);
    }
  };

  if (!user) return <div className="p-6">Loading user data...</div>;

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">
      <StudentSidebar user={user} />
      <div className="flex-1 overflow-auto pt-16 md:pt-0">
        <main className="p-4 md:p-6">
          {/* SUMMARY */}
          <div className="mb-6 md:mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col md:flex-row md:items-center mb-4 md:mb-0">
                <div className="flex items-center justify-center md:justify-start mb-4 md:mb-0 md:mr-4">
                  <img
                    src="/images/logo-black.png"
                    alt="Smart Campus Logo"
                    className="h-16 w-16 md:h-24 md:w-24 object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold orange-text text-center md:text-left">SUMMARY</h1>
                  <div className="flex flex-col md:flex-row md:space-x-8 text-sm mt-2">
                    <p><span className="font-semibold">Date:</span> {formattedDate}</p>
                   <p><span className="font-semibold">USER:</span> {`${user?.firstName} ${user?.surname}`.toUpperCase()}</p>
                    <p><span className="font-semibold">ID:</span> {user?.role === "lecturer" ? user?.lecturerId : user?.studentId}</p>
                    <p className="hidden md:block"><span className="font-semibold">COURSE:</span> {user?.course}</p>
                  </div>
                  <div className="text-sm mt-1">
                    <p className="md:hidden"><span className="font-semibold">COURSE:</span> {user?.course}</p>
                    
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 md:static">
                <InboxButton userId={user._id} />
              </div>
            </div>
          </div>

          {/* ANNOUNCEMENTS */}
          <div className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold orange-text mb-4">ANNOUNCEMENTS</h2>
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                {isClient && (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lecturer</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attachment</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notification</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"></th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {Array.isArray(announcements) && announcements.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-6 py-4 text-center text-sm text-gray-500">
                            No announcements available.
                          </td>
                        </tr>
                      ) : (
                        announcements.map((a: any) => (
                          <tr key={a._id}>
                            <td className="px-6 py-4 text-sm text-gray-600">{new Date(a.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{a.postedByName}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{a.courseName}</td>
                            <td className="px-6 py-4 text-sm text-blue-600">
                              {a.fileData ? (
                                <a
                                  href={`/api/announcements/${a._id}/file`}
                                  target="_blank"
                                  rel="noopener anoreferrer"
                                  className="hover:underline"
                                >
                                  Download File
                                </a>
                              ) : "-"}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {a.message.length > 60 ? `${a.message.slice(0, 60)}...` : a.message}
                            </td>
                            <td className="px-6 py-4 text-sm text-right">
                              <button
                                className="inline-flex items-center py-2 px-4 text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition duration-200"
                                onClick={() => handleViewMessage(a.message)}
                              >
                                <Eye className="mr-2" size={16} />
                                View
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          {/* TIMETABLES */}
          <div className="mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl font-bold orange-text mb-4">TIMETABLES</h2>
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                {isClient && (
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Uploaded By</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Uploaded On</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">File</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {Array.isArray(timetables) && timetables.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                            No timetables available.
                          </td>
                        </tr>
                      ) : (
                        timetables.map((t: any) => (
                          <tr key={t._id}>
                            <td className="px-6 py-4 text-sm text-gray-600">{t.course}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{t.title}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{t.uploadedBy}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{new Date(t.uploadedOn).toLocaleString()}</td>
                            <td className="px-6 py-4 text-sm text-blue-600">
                              {t.file ? (
                                <a
                                  href={`/api/timetables/${t._id}/file`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:underline"
                                >
                                  Download File
                                </a>
                              ) : "-"}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg w-1/2">
            <h2 className="text-xl font-semibold">Announcement</h2>
            <p className="text-gray-600 mt-4">{selectedAnnouncement}</p>
            <button
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg"
              onClick={handleCloseModal}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}