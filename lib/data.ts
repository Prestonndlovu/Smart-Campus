// Static data for the Smart Campus system

export interface User {
  surname: any
  teaching: never[]
  id: string
  name: string
  role: "student" | "lecturer" | "admin"
  email?: string
}

export interface Module {
  id: string
  code: string
  name: string
  year: string
  totalStudents: number
  groups: {
    [key: string]: number
  }
}

export interface Announcement {
  id: string
  date: string
  file?: string
  lecturer: string
  auditorium?: string
  meetingTime?: string
  uploadedBy: string
  content: string
}

export interface Class {
  id: string
  date: string
  moduleCode: string
  class1: {
    time: string
    auditorium: string
  }
  class2?: {
    time: string
    auditorium: string
  }
  class3?: {
    time: string
    auditorium: string
  }
}

export interface Auditorium {
  id: string
  code: string
  color: string
  available: boolean
}

export interface Message {
  id: string
  sender: string
  senderRole: "admin" | "lecturer" | "student"
  recipient: string
  subject: string
  content: string
  date: string
  read: boolean
  important: boolean
}

// Users
export const users: User[] = [
  {
    id: "250301005",
    name: "Ms. Beverly Maduna",
    role: "lecturer",
    surname :"Ndlovu",
    email: "beverly.maduna@example.edu",
    teaching: []
  },
  {
    id: "H74855-0255",
    name: "Ntokozo Dube",
    surname :"dube",
    role: "student",
    email: "ntokozo.dube@example.edu",
    teaching: []
  },
]

// Modules
export const modules: Module[] = [
  {
    id: "1",
    code: "74885",
    name: "IT - INTRODUCTION TO INFORMATION TECHNOLOGY",
    year: "Y1",
    totalStudents: 216,
    groups: {
      A: 32,
      B: 29,
      C: 33,
      D: 27,
      E: 32,
      F: 32,
      G: 31,
    },
  },
  {
    id: "2",
    code: "95885",
    name: "IT - NETWORKING 201",
    year: "Y2",
    totalStudents: 188,
    groups: {
      A: 30,
      B: 30,
      C: 30,
      D: 25,
      E: 23,
      F: 30,
      G: 20,
    },
  },
]

// Announcements
export const announcements: Announcement[] = [
  {
    id: "1",
    date: "2025-04-28",
    file: "lecture_notes.pdf",
    lecturer: "CMS18577-012, B. Maduna",
    auditorium: "A-37",
    meetingTime: "15:00 hrs",
    uploadedBy: "B. Maduna",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
  },
  {
    id: "2",
    date: "2025-04-27",
    lecturer: "CMS18577-012, B. Maduna",
    uploadedBy: "B. Maduna",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
  },
  {
    id: "3",
    date: "2025-04-26",
    file: "assignment_2.pdf",
    lecturer: "CMS18577-012, B. Maduna",
    auditorium: "S-22",
    meetingTime: "09:00 hrs",
    uploadedBy: "B. Maduna",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
  },
  {
    id: "4",
    date: "2025-04-25",
    lecturer: "CMS18577-012, B. Maduna",
    uploadedBy: "B. Maduna",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
  },
  {
    id: "5",
    date: "2025-04-24",
    file: "study_guide.pdf",
    lecturer: "CMS18577-012, B. Maduna",
    auditorium: "J-37",
    meetingTime: "14:30 hrs",
    uploadedBy: "B. Maduna",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
  },
  {
    id: "6",
    date: "2025-04-23",
    file: "exam_prep.pdf",
    lecturer: "CMS18577-012, B. Maduna",
    auditorium: "A-37",
    meetingTime: "08:30 hrs",
    uploadedBy: "B. Maduna",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
  },
]

// Classes
export const classes: Class[] = [
  {
    id: "1",
    date: "2025-04-23",
    moduleCode: "74885",
    class1: {
      time: "10:30 hrs",
      auditorium: "A-37",
    },
    class2: {
      time: "13:30 hrs",
      auditorium: "B-24",
    },
    class3: {
      time: "15:30 hrs",
      auditorium: "A-37",
    },
  },
  {
    id: "2",
    date: "2025-04-22",
    moduleCode: "74885",
    class1: {
      time: "08:30 hrs",
      auditorium: "E-09",
    },
    class2: {
      time: "11:30 hrs",
      auditorium: "C-01",
    },
    class3: {
      time: "15:30 hrs",
      auditorium: "M-01",
    },
  },
  {
    id: "3",
    date: "2025-04-21",
    moduleCode: "95885",
    class1: {
      time: "07:30 hrs",
      auditorium: "S-22",
    },
    class2: {
      time: "09:30 hrs",
      auditorium: "S-22",
    },
    class3: {
      time: "15:30 hrs",
      auditorium: "M-01",
    },
  },
  {
    id: "4",
    date: "2025-04-20",
    moduleCode: "74885",
    class1: {
      time: "08:30 hrs",
      auditorium: "M-01",
    },
    class3: {
      time: "13:30 hrs",
      auditorium: "E-05",
    },
  },
]

// Auditoriums
export const auditoriums: Auditorium[] = [
  { id: "1", code: "A-37", color: "bg-red-500", available: true },
  { id: "2", code: "B-24", color: "bg-green-800", available: true },
  { id: "3", code: "C-01", color: "bg-red-500", available: true },
  { id: "4", code: "E-09", color: "bg-green-800", available: true },
  { id: "5", code: "J-37", color: "bg-red-500", available: true },
  { id: "6", code: "H-55", color: "bg-red-500", available: true },
  { id: "7", code: "M-01", color: "bg-green-800", available: true },
  { id: "8", code: "S-22", color: "bg-red-500", available: true },
]

// Notifications
export const notifications = [
  {
    id: "1",
    type: "important",
    content:
      "This is a friendly reminder about our upcoming online departmental meeting. Your participation is highly valued as we will be discussing important updates, upcoming events, and other key agenda items.",
    date: "22May 2025",
    time: "2:30pm on MS Teams - use your credentials for logging in",
  },
]

// Admin Messages
export const adminMessages: Message[] = [
  {
    id: "1",
    sender: "System Administrator",
    senderRole: "admin",
    recipient: "all",
    subject: "System Maintenance Notice",
    content:
      "The Smart Campus system will be undergoing maintenance on Saturday, May 3rd, from 2:00 AM to 6:00 AM. During this time, the system may be unavailable. We apologize for any inconvenience.",
    date: "2025-04-28",
    read: false,
    important: true,
  },
  {
    id: "2",
    sender: "Academic Affairs",
    senderRole: "admin",
    recipient: "all",
    subject: "End of Semester Procedures",
    content:
      "Please be reminded that all final grades must be submitted by May 15th. The system will lock grade submissions after this date. Contact the registrar's office if you need an extension.",
    date: "2025-04-27",
    read: false,
    important: true,
  },
  {
    id: "3",
    sender: "IT Support",
    senderRole: "admin",
    recipient: "all",
    subject: "New Features Available",
    content:
      "We've added new features to the Smart Campus system, including improved grade tracking and attendance management. Check the help section for tutorials on these new features.",
    date: "2025-04-25",
    read: true,
    important: false,
  },
  {
    id: "4",
    sender: "Campus Security",
    senderRole: "admin",
    recipient: "all",
    subject: "Security Alert",
    content:
      "There have been reports of unauthorized individuals attempting to access campus buildings. Please ensure you carry your ID card at all times and report any suspicious activity.",
    date: "2025-04-24",
    read: true,
    important: true,
  },
  {
    id: "5",
    sender: "Library Services",
    senderRole: "admin",
    recipient: "all",
    subject: "Extended Library Hours",
    content:
      "The main library will extend its hours during the final exam period. Starting May 1st, the library will be open 24/7 until the end of the exam period on May 20th.",
    date: "2025-04-22",
    read: true,
    important: false,
  },
]

export const courses = [
  {
    id: "1",
    code: "74885",
    name: "INTRODUCTION TO INFORMATION TECHNOLOGY",
    faculty: "Information Technology",
    duration: "3 years",
    credits: 120,
    status: "active",
  },
  {
    id: "2",
    code: "95885",
    name: "NETWORKING 201",
    faculty: "Information Technology",
    duration: "1 year",
    credits: 60,
    status: "active",
  },
  {
    id: "3",
    code: "85421",
    name: "BUSINESS ADMINISTRATION",
    faculty: "Business",
    duration: "4 years",
    credits: 180,
    status: "active",
  },
  {
    id: "4",
    code: "63254",
    name: "MUSIC & MUSICOLOGY",
    faculty: "Arts",
    duration: "3 years",
    credits: 120,
    status: "inactive",
  },
  {
    id: "5",
    code: "78965",
    name: "COMPUTER SCIENCE",
    faculty: "Information Technology",
    duration: "4 years",
    credits: 180,
    status: "active",
  },
]
