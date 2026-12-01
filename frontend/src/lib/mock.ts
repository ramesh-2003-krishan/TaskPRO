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

export default mockApi;