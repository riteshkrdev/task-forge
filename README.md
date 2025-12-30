# **🚀 Task Forge: A Jira-Inspired Frontend Task Management Application**

## **🌟 Project Overview**

**Task Forge** is a proof-of-concept frontend application designed to showcase a modern, component-driven architecture using React and Tailwind CSS. It simulates the core project management experience of tools like Jira, featuring a customizable workflow (Kanban Board), detailed task listing, and a project dashboard with key metrics.

The primary goal of this project is to demonstrate proficiency in:

* **Component-Based Architecture:** Implementing a clear, reusable component hierarchy using Container/Presentational patterns.
* **State Management:** Strategic use of React Context for global state and local state for UI concerns.
* **Data Simulation:** Mimicking real-world asynchronous API calls and data integration on the frontend.
* **Modern Styling:** Utilizing **Tailwind CSS** for rapid and utility-first styling.
* **Enterprise Features:** Implementing data visualization (charts) and advanced task interactions (Drag-and-Drop).

---

## **✅ Current Project Status (Dec 2025)**

The application core is **fully functional**. Users can currently:

* View tasks in a spreadsheet-style **List View**.
* Visualize workflows on a **Kanban Board**.
* **Drag and Drop** tasks between Kanban columns to update status.
* **Create and Edit** tasks via a modal (CRUD operations).
* Experience simulated data loading states (spinners).

---

## **🛠️ Technical Stack**

* **Framework:** React (Functional Components and Hooks)
* **Styling:** Tailwind CSS
* **State Management:** React Context API 
* **Routing:** React Router DOM
* **Drag & Drop:** dnd-kit
* **Data Visualization:** *TBD (Coming in Phase 4)*

---

## **🧱 Architectural Design**

### **1. Data Model & Mock Structure**

The application uses flat JSON structures to manage project entities. Data relationships are maintained using simple ID references.

**Core Entities:**

* **Project:** High-level container for tasks (`id`, `name`, `status`, `targetDate`).
* **Task:** The primary work unit (`id`, `projectId`, `title`, `status`, `priorityId`, `estimatedHours`).
* **Priority:** Lookup table for styling (`id`, `name`, `color`).

### **2. Component Hierarchy**

The application follows a modular structure:

| Component Group | Examples | Responsibility |
| --- | --- | --- |
| **Root/Context** | `TaskForgeApp`, `TaskForgeContext` | Global state initialization and data loading. |
| **Layout** | `AppLayout`, `Sidebar`, `Header` | Primary navigation and persistent UI. |
| **Containers** | `DashboardPage`, `KanbanBoardPage` | Fetching global state, filtering, and handling business logic. |
| **Presentational** | `TaskCard`, `TaskListTable` | Pure UI rendering based on props. |

### **3. State Management Strategy**

* **Global State:** React Context API (Projects, Tasks, Loading States).
* **Local State:** `useState` (Modals, Form Inputs, Sidebar toggles).
* **Derived State:** `useMemo` (Filtered/Sorted lists).

---

## **🗺️ Implementation Plan & Progress**

The project is segmented into four phases.
**Current Status: Phase 3 Completed.**

### **Phase 1: Foundation and Static UI**

* [x] 1. Set up React project and configure Tailwind CSS.
* [x] 2. Implement static AppLayout, Sidebar, and Header.
* [x] 3. Define and implement React Router for the three primary project views (`/dashboard`, `/kanban`, `/list`).

### **Phase 2: Data Integration and Simulation**

* [x] 4. Create the `TaskForgeContext` for global state.
* [x] 5. Develop `mockApiService.js` with `setTimeout` delays to simulate network latency.
* [x] 6. Implement global data loading and state population (Loading Spinners integrated).

### **Phase 3: Core Views and Interactions**

* [x] 7. **TaskListTablePage:** Implement `TaskListTable` component with list rendering.
* [x] 8. **KanbanBoardPage:** Implement `KanbanColumn`, `TaskCard`, and **Drag-and-Drop** logic for status updates.
* [x] 9. **Task Management (CRUD):** Build `TaskModal` to Add/Edit tasks and update global state.

### **Phase 4: Pro Features and Polish (Next Steps)**

* [ ] 10. **DashboardPage:** Implement `StatsCard` components to display key project metrics (Task Totals, Completion Rate).
* [ ] 11. **Data Visualization:** Integrate a charting library (e.g., Recharts) and implement the `BurnDownChart`.
* [ ] 12. **Future Scope:** Build the initial layout for the Timeline/Gantt Chart view.