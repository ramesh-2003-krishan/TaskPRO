export const mockApi = {
    get: () => Promise.resolve({ data: {} }),
    post: () => Promise.resolve({ data: {} }),
    put: () => Promise.resolve({ data: {} }),
    delete: () => Promise.resolve({ data: {} }),
};
export interface Project {
  id: string;
  name: string;
  description: string;
  color: string;
}

export const projects: Project[] = [
  {
    id: "1",
    name: "Platform Redesign",
    description: "Redesign the platform with a modern, responsive UI and improved user experience.",
    color: "bg-accent",
  },
  {
    id: "2",
    name: "Mobile App",
    description: "Develop a user-friendly mobile application with essential task management features.",
    color: "bg-ok",
  },
  {
    id: "3",
    name: "API Integration",
    description: "Integrate backend APIs to connect application services and manage data efficiently.",
    color: "bg-warn",
  },
  {
    id: "4",
    name: "Design System",
    description: "Build a reusable design system with consistent components, colors, and typography.",
    color: "bg-pink",
  },
];

export const mockUser = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    plan: "Pro"
};

export const mockWeekly = [
    { day: "Monday", completed: 5 ,Added: 2},
    { day: "Tuesday", completed: 3 ,Added: 1},
    { day: "Wednesday", completed: 7 ,Added: 3},
    { day: "Thursday", completed: 2 ,Added: 0},
    { day: "Friday", completed: 4 ,Added: 2}
];

export const mockProgress = { backlog: 10, inProgress: 5, inReview: 15, done: 3 };

export const ActiveTasks = [
    {
        task: "Design new UI for the dashboard",
        date: "2024-06-01",
        status: "In Progress",
        profile: "/placeholder.svg"
    },
    {
        task: "Implement authentication system",
        date: "2024-06-02",
        status: "In Review",
        profile: "/placeholder.svg"
    },
    {
        task: "Write unit tests for the API",
        date: "2024-06-03",
        status: "Done",
        profile: "/placeholder.svg"
    }
];

export const mockProjectCards = [
  { id: "1", name: "Platform Redesign", color: "bg-accent", openTasks: 24, progress: 80 },
  { id: "2", name: "Mobile App", color: "bg-ok", openTasks: 18, progress: 60 },
  { id: "3", name: "API Integration", color: "bg-warn", openTasks: 12, progress: 40 },
  { id: "4", name: "Design System", color: "bg-pink", openTasks: 9, progress: 30 },
];

export interface TeamMember {
  id: number;
  name: string;
  age: number;
  email: string;
  university: string;
  photo: string;
  color: string;
  assignedTask : number;
  completedTask: number;
  isLoggedIn: boolean;
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ramesh Krishan",
    age: 23,
    email: "ramesh@example.com",
    university: "University of Kelaniya",
    photo: "https://i.pravatar.cc/150?img=12",
    color: "bg-accent",
    assignedTask : 8,
    completedTask: 7,
    isLoggedIn: true,
  },
  {
    id: 2,
    name: "Kasun Perera",
    age: 24,
    email: "kasun@example.com",
    university: "University of Colombo",
    photo: "https://i.pravatar.cc/150?img=13",
    color: "bg-blue-500",
    assignedTask : 8,
    completedTask: 7,
    isLoggedIn: false,
  },
  {
    id: 3,
    name: "Tharushi Silva",
    age: 22,
    email: "tharushi@example.com",
    university: "University of Sri Jayewardenepura",
    photo: "https://i.pravatar.cc/150?img=47",
    color: "bg-purple-500",
    assignedTask : 8,
    completedTask: 7,
    isLoggedIn: false,
  },
  {
    id: 4,
    name: "Nimesh Fernando",
    age: 25,
    email: "nimesh@example.com",
    university: "University of Moratuwa",
    photo: "https://i.pravatar.cc/150?img=14",
    color: "bg-emerald-500",
    assignedTask : 8,
    completedTask: 7,
    isLoggedIn: false,
  },
  {
    id: 5,
    name: "Dinithi Jayawardena",
    age: 23,
    email: "dinithi@example.com",
    university: "University of Kelaniya",
    photo: "https://i.pravatar.cc/150?img=48",
    color: "bg-pink-500",
    assignedTask : 8,
    completedTask: 7,
    isLoggedIn: false,
  },
  {
    id: 6,
    name: "Chamod Wijesinghe",
    age: 24,
    email: "chamod@example.com",
    university: "SLIIT",
    photo: "https://i.pravatar.cc/150?img=15",
    color: "bg-orange-500",
    assignedTask : 8,
    completedTask: 7,
    isLoggedIn: false,
  },
];

export type TaskStatus = "Backlog" | "In Progress" | "In Review" | "Done";

export type TaskPriority = "High" | "Medium" | "Low";

export interface Task {
  id: number;
  title: string;
  projectId: string;
  assignedTo: number;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  tags: string[];
  starred: boolean;
  createdDate: string;
  completedDate?: string;
}

export const tasks: Task[] = [

  {
    id: 1,
    title: "Redesign Dashboard Interface",
    projectId: "1",
    assignedTo: 1,
    status: "In Progress",
    priority: "High",
    dueDate: "2026-11-30",
    tags: ["UI/UX", "Frontend"],
    starred: true,
    createdDate: "2026-11-10",
  },
  {
    id: 2,
    title: "Implement Responsive Navigation",
    projectId: "1",
    assignedTo: 1,
    status: "In Review",
    priority: "Medium",
    dueDate: "2026-11-28",
    tags: ["Responsive", "Frontend"],
    starred: false,
    createdDate: "2026-11-12",
  },
  {
    id: 3,
    title: "Create Reusable UI Components",
    projectId: "4",
    assignedTo: 1,
    status: "Done",
    priority: "High",
    dueDate: "2026-11-20",
    tags: ["Components", "Design"],
    starred: true,
    createdDate: "2026-11-05",
    completedDate: "2026-11-19",
  },
  {
    id: 4,
    title: "Develop Team Management Page",
    projectId: "1",
    assignedTo: 1,
    status: "Backlog",
    priority: "High",
    dueDate: "2026-11-30",
    tags: ["React", "Frontend"],
    starred: false,
    createdDate: "2026-11-18",
  },
  {
    id: 5,
    title: "Integrate Task Performance Charts",
    projectId: "1",
    assignedTo: 1,
    status: "In Progress",
    priority: "Medium",
    dueDate: "2026-11-29",
    tags: ["Charts", "Dashboard"],
    starred: true,
    createdDate: "2026-11-15",
  },

  {
    id: 6,
    title: "Design Mobile Login Screen",
    projectId: "2",
    assignedTo: 2,
    status: "Done",
    priority: "High",
    dueDate: "2026-11-18",
    tags: ["Mobile", "UI/UX"],
    starred: false,
    createdDate: "2026-11-05",
    completedDate: "2026-11-17",
  },
  {
    id: 7,
    title: "Implement User Authentication",
    projectId: "2",
    assignedTo: 2,
    status: "In Progress",
    priority: "High",
    dueDate: "2026-11-30",
    tags: ["Authentication", "Backend"],
    starred: true,
    createdDate: "2026-11-12",
  },
  {
    id: 8,
    title: "Develop Mobile Profile Screen",
    projectId: "2",
    assignedTo: 2,
    status: "Backlog",
    priority: "Low",
    dueDate: "2026-11-29",
    tags: ["Mobile", "Frontend"],
    starred: false,
    createdDate: "2026-11-19",
  },
  {
    id: 9,
    title: "Test Mobile Application Navigation",
    projectId: "2",
    assignedTo: 2,
    status: "In Review",
    priority: "Medium",
    dueDate: "2026-11-27",
    tags: ["Testing", "Mobile"],
    starred: false,
    createdDate: "2026-11-14",
  },

  {
    id: 10,
    title: "Create API Authentication Endpoints",
    projectId: "3",
    assignedTo: 3,
    status: "In Progress",
    priority: "High",
    dueDate: "2026-11-30",
    tags: ["API", "Authentication"],
    starred: true,
    createdDate: "2026-11-08",
  },
  {
    id: 11,
    title: "Integrate User Data API",
    projectId: "3",
    assignedTo: 3,
    status: "Done",
    priority: "Medium",
    dueDate: "2026-11-21",
    tags: ["API", "Integration"],
    starred: false,
    createdDate: "2026-11-10",
    completedDate: "2026-11-20",
  },
  {
    id: 12,
    title: "Implement Error Handling",
    projectId: "3",
    assignedTo: 3,
    status: "In Review",
    priority: "High",
    dueDate: "2026-11-29",
    tags: ["Backend", "Testing"],
    starred: true,
    createdDate: "2026-11-16",
  },
  {
    id: 13,
    title: "Document API Endpoints",
    projectId: "3",
    assignedTo: 3,
    status: "Backlog",
    priority: "Low",
    dueDate: "2026-11-30",
    tags: ["Documentation", "API"],
    starred: false,
    createdDate: "2026-11-20",
  },

  {
    id: 14,
    title: "Create Design System Color Palette",
    projectId: "4",
    assignedTo: 4,
    status: "Done",
    priority: "Medium",
    dueDate: "2026-11-17",
    tags: ["Design", "Colors"],
    starred: true,
    createdDate: "2026-11-04",
    completedDate: "2026-11-16",
  },
  {
    id: 15,
    title: "Develop Typography Guidelines",
    projectId: "4",
    assignedTo: 4,
    status: "In Progress",
    priority: "Medium",
    dueDate: "2026-11-28",
    tags: ["Typography", "Design"],
    starred: false,
    createdDate: "2026-11-13",
  },
  {
    id: 16,
    title: "Build Reusable Button Components",
    projectId: "4",
    assignedTo: 4,
    status: "In Review",
    priority: "High",
    dueDate: "2026-11-30",
    tags: ["Components", "Frontend"],
    starred: true,
    createdDate: "2026-11-15",
  },
  {
    id: 17,
    title: "Prepare Component Documentation",
    projectId: "4",
    assignedTo: 4,
    status: "Backlog",
    priority: "Low",
    dueDate: "2026-11-30",
    tags: ["Documentation", "Design"],
    starred: false,
    createdDate: "2026-11-21",
  },

  {
    id: 18,
    title: "Create Dashboard Wireframes",
    projectId: "1",
    assignedTo: 5,
    status: "Done",
    priority: "High",
    dueDate: "2026-11-15",
    tags: ["Wireframe", "UI/UX"],
    starred: false,
    createdDate: "2026-11-02",
    completedDate: "2026-11-14",
  },
  {
    id: 19,
    title: "Design Task Details Modal",
    projectId: "1",
    assignedTo: 5,
    status: "In Progress",
    priority: "High",
    dueDate: "2026-11-29",
    tags: ["UI/UX", "Design"],
    starred: true,
    createdDate: "2026-11-12",
  },
  {
    id: 20,
    title: "Create Mobile App Prototype",
    projectId: "2",
    assignedTo: 5,
    status: "In Review",
    priority: "Medium",
    dueDate: "2026-11-30",
    tags: ["Prototype", "Mobile"],
    starred: false,
    createdDate: "2026-11-18",
  },
  {
    id: 21,
    title: "Improve Dashboard Accessibility",
    projectId: "1",
    assignedTo: 5,
    status: "Backlog",
    priority: "Medium",
    dueDate: "2026-11-30",
    tags: ["Accessibility", "Frontend"],
    starred: true,
    createdDate: "2026-11-20",
  },

  {
    id: 22,
    title: "Write API Integration Tests",
    projectId: "3",
    assignedTo: 6,
    status: "Done",
    priority: "High",
    dueDate: "2026-11-19",
    tags: ["Testing", "API"],
    starred: false,
    createdDate: "2026-11-08",
    completedDate: "2026-11-18",
  },
  {
    id: 23,
    title: "Fix API Response Validation",
    projectId: "3",
    assignedTo: 6,
    status: "In Progress",
    priority: "High",
    dueDate: "2026-11-30",
    tags: ["API", "Bug Fix"],
    starred: true,
    createdDate: "2026-11-15",
  },
  {
    id: 24,
    title: "Optimize API Request Performance",
    projectId: "3",
    assignedTo: 6,
    status: "In Review",
    priority: "Medium",
    dueDate: "2026-11-29",
    tags: ["Performance", "Backend"],
    starred: false,
    createdDate: "2026-11-17",
  },
  {
    id: 25,
    title: "Prepare API Deployment Checklist",
    projectId: "3",
    assignedTo: 6,
    status: "Backlog",
    priority: "Low",
    dueDate: "2026-11-30",
    tags: ["Deployment", "Documentation"],
    starred: false,
    createdDate: "2026-11-22",
  },
];

export default mockApi;