export const TASKS_DATA = [
  // --- URGENT / TODAY TASKS ---
  {
    "id": "TODAY#1",
    "title": "Install & Setup Toastr",
    "description": "Get `react-hot-toast` or `react-toastify` into the project. Trigger a success toast when a task is deleted.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 9, 2026",
    "dueDateWarning": true,
    "priority": "highest",
    "labels": ["setup", "config"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#2",
    "title": "Logic: Add New Task",
    "description": "Map your \"Add Task\" Modal inputs to a state object. On \"Save,\" push that object into your main tasks array.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 9, 2026",
    "dueDateWarning": true,
    "priority": "highest",
    "labels": ["setup", "config"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#3",
    "title": "Logic: Search Bar",
    "description": "Create an input at the top of your list. Use a \".filter()\" method to show only the tasks whose titles include the search string.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 10, 2026",
    "dueDateWarning": false,
    "priority": "highest",
    "labels": ["setup", "config"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#4",
    "title": "Logic: Edit Task (Data Fetch)",
    "description": "When the 'Edit' button is clicked, pass that specific task's ID to the modal and pre-fill the input fields.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 10, 2026",
    "dueDateWarning": false,
    "priority": "high",
    "labels": ["logic", "modal"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#5",
    "title": "Logic: Edit Task (State Update)",
    "description": "On 'Update,' use .map() to find the task by ID in your state and replace it with the new values.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 11, 2026",
    "dueDateWarning": false,
    "priority": "highest",
    "labels": ["logic", "state-management"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#6",
    "title": "Logic: Advanced Filtering",
    "description": "Implement the filter logic (e.g., filter by 'Status' or 'Priority') using the same state-driven approach.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 12, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["feature", "filtering"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#7",
    "title": "Logic: State Persistence",
    "description": "Wrap your state updates in a useEffect that saves the tasks array to localStorage.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 12, 2026",
    "dueDateWarning": false,
    "priority": "high",
    "labels": ["storage", "config"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "TODAY#8",
    "title": "Final Logic Check",
    "description": "Ensure your 3 Meaningful Commits are pushed to GitHub.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 13, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["git", "deployment"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },

  // --- COMPLETED / HISTORICAL TASKS ---
  {
    "id": "1",
    "title": "Initialize React project with Vite",
    "description": "Scaffold the initial application using Vite with React and SWC.",
    "status": "DONE",
    "comments": 2,
    "commentsList": [
      {
        "id": "c1-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Decided to use Vite instead of CRA for better performance.",
        "created": "Jan 1, 2026 10:30 AM"
      },
      {
        "id": "c1-2",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Initial commit pushed to main branch.",
        "created": "Jan 1, 2026 11:15 AM"
      }
    ],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 2, 2026",
    "dueDateWarning": false,
    "priority": "highest",
    "labels": ["setup", "config"],
    "created": "Jan 1, 2026",
    "updated": "Jan 2, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "2",
    "title": "Configure ESLint and Prettier",
    "description": "Set up code linting and formatting rules to ensure code consistency.",
    "status": "DONE",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 2, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["dx"],
    "created": "Jan 1, 2026",
    "updated": "Jan 2, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "3",
    "title": "Setup React Router DOM",
    "description": "Install react-router-dom and configure the main routing file.",
    "status": "DONE",
    "comments": 1,
    "commentsList": [
      {
        "id": "c3-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Going with the new Data Router (createBrowserRouter) API.",
        "created": "Jan 3, 2026 02:00 PM"
      }
    ],
    "assignee": null,
    "dueDate": "Jan 5, 2026",
    "dueDateWarning": false,
    "priority": "high",
    "labels": ["routing"],
    "created": "Jan 3, 2026",
    "updated": "Jan 5, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "9",
    "title": "Create reusable Button and Input components",
    "description": "Build atomic components for Buttons and Inputs with variant support.",
    "status": "DONE",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 7, 2026",
    "dueDateWarning": false,
    "priority": "low",
    "labels": ["ui-kit"],
    "created": "Jan 5, 2026",
    "updated": "Jan 7, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "11",
    "title": "Set up Redux Toolkit for state management",
    "description": "Configure the Redux store, install RTK Query, and create initial slices.",
    "status": "DONE",
    "comments": 2,
    "commentsList": [
      {
        "id": "c11-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Store configured. Added TypeScript types for RootState.",
        "created": "Jan 7, 2026 10:00 AM"
      },
      {
        "id": "c11-2",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Decided to keep UI state (like modal open) local, not global.",
        "created": "Jan 9, 2026 02:20 PM"
      }
    ],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 8, 2026",
    "dueDateWarning": false,
    "priority": "highest",
    "labels": ["state", "setup"],
    "created": "Jan 6, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },

  // --- IN PROGRESS TASKS ---
  {
    "id": "4",
    "title": "Create Application Layout (Sidebar + Navbar)",
    "description": "Develop the main shell of the application.",
    "status": "IN PROGRESS",
    "comments": 5,
    "commentsList": [
      {
        "id": "c4-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Sidebar width fixed at 240px.",
        "created": "Jan 7, 2026 09:00 AM"
      },
      {
        "id": "c4-2",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Need to fix the z-index issue with the navbar.",
        "created": "Jan 7, 2026 10:30 AM"
      },
      {
        "id": "c4-3",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Added transition effects for the collapse action.",
        "created": "Jan 8, 2026 04:15 PM"
      }
    ],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 10, 2026",
    "dueDateWarning": true,
    "priority": "highest",
    "labels": ["ui", "layout"],
    "created": "Jan 6, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "5",
    "title": "Implement Dark Mode Theme Context",
    "description": "Create a ThemeContext to manage light/dark mode state.",
    "status": "IN PROGRESS",
    "comments": 1,
    "commentsList": [
      {
        "id": "c5-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Context created, need to wrap the App component.",
        "created": "Jan 8, 2026 03:30 PM"
      }
    ],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 9, 2026",
    "dueDateWarning": true,
    "priority": "medium",
    "labels": ["theme", "ui"],
    "created": "Jan 7, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },

  // --- BACKLOG (Future work, but created Today) ---
  {
    "id": "6",
    "title": "Build 'Create Task' Modal Form",
    "description": "Design the form for adding new tasks.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 12, 2026",
    "dueDateWarning": false,
    "priority": "high",
    "labels": ["feature", "forms"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "7",
    "title": "Design Drag and Drop Board logic",
    "description": "Implement the Kanban board drag-and-drop functionality.",
    "status": "TODO",
    "comments": 2,
    "commentsList": [
      {
        "id": "c7-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Researching libraries: dnd-kit vs react-beautiful-dnd.",
        "created": "Jan 8, 2026 10:00 AM"
      }
    ],
    "assignee": null,
    "dueDate": "Jan 15, 2026",
    "dueDateWarning": false,
    "priority": "highest",
    "labels": ["complex", "feature"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "8",
    "title": "Integrate Firebase Authentication",
    "description": "Set up Firebase project and implement Login/Signup.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 16, 2026",
    "dueDateWarning": false,
    "priority": "high",
    "labels": ["backend", "auth"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "10",
    "title": "Fix overflow issue in Sidebar",
    "description": "Sidebar content gets cut off on smaller screens.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 11, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["bug", "css"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "12",
    "title": "Create 404 Not Found Page",
    "description": "Design a friendly error page.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 18, 2026",
    "dueDateWarning": false,
    "priority": "lowest",
    "labels": ["ui"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "13",
    "title": "Refactor Project Card Component",
    "description": "Clean up the code in ProjectCard.tsx.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 20, 2026",
    "dueDateWarning": false,
    "priority": "low",
    "labels": ["refactor"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "14",
    "title": "Implement Task Filtering by Assignee",
    "description": "Add logic to the dashboard to filter visible tasks.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 14, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["feature"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "15",
    "title": "Add loading skeletons for dashboard",
    "description": "Create a skeleton loader component.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 14, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["ux"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "16",
    "title": "Research chart libraries for Analytics",
    "description": "Evaluate Recharts vs Chart.js.",
    "status": "DONE",
    "comments": 1,
    "commentsList": [
      {
        "id": "c16-1",
        "author": { "name": "Ritesh Kumar", "avatar": "RK" },
        "text": "Selected Recharts because it's built specifically for React.",
        "created": "Jan 8, 2026 09:00 AM"
      }
    ],
    "assignee": { "name": "Ritesh Kumar", "avatar": "RK" },
    "dueDate": "Jan 8, 2026",
    "dueDateWarning": false,
    "priority": "low",
    "labels": ["research"],
    "created": "Jan 7, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "17",
    "title": "Implement search functionality in header",
    "description": "Add a global search bar in the header.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 19, 2026",
    "dueDateWarning": false,
    "priority": "medium",
    "labels": ["feature"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "18",
    "title": "Write unit tests for utility functions",
    "description": "Add Jest/Vitest tests for date formatters.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 21, 2026",
    "dueDateWarning": false,
    "priority": "high",
    "labels": ["testing"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "19",
    "title": "Optimize bundle size",
    "description": "Analyze the build bundle and implement lazy loading.",
    "status": "TODO",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 25, 2026",
    "dueDateWarning": false,
    "priority": "low",
    "labels": ["performance"],
    "created": "Jan 8, 2026",
    "updated": "Jan 8, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  },
  {
    "id": "20",
    "title": "Deploy initial version to Vercel",
    "description": "Connect the GitHub repo to Vercel.",
    "status": "DONE",
    "comments": 0,
    "commentsList": [],
    "assignee": null,
    "dueDate": "Jan 1, 2026",
    "dueDateWarning": false,
    "priority": "highest",
    "labels": ["deployment"],
    "created": "Dec 28, 2025",
    "updated": "Jan 1, 2026",
    "reporter": { "name": "Ritesh Kumar", "avatar": "RK" }
  }
];

export const statusOptions = ["TODO", "IN PROGRESS", "In REVIEW","DONE"];
export  const priorityOptions = ["lowest", "low", "medium", "high", "highest"];

// 2. DEFAULT EXPORT: Recommended when you have one main thing to export from the file.
// A file can only have one default export.

// const DEFAULT_USER_PROFILE = {
//   name: "Guest",
//   isLoggedIn: false
// };

// export default DEFAULT_USER_PROFILE;