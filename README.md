## 🚀 Task Management Application

A React + TypeScript task management application that allows users to create, update, and manage tasks in a to-do list. This project demonstrates component-based architecture, state management, and interactive UI design.

### 🌐 Live Demo

Check out the live demo:
Task Management App Live

### 📝 Features

✅ Task List: View all tasks with their titles and status.

➕ Add Task: Input field + button to create new tasks.

✔ Mark Completed: Completed tasks visually distinguished (strikethrough or color).

✏ Edit Task: Modify the title of an existing task.

🗑 Delete Task: Remove tasks from the list.

⚡ State Management: Using React useState for task operations.

🔹 Reusable Components: Modular components (TaskList, TaskItem, AddTaskForm).

🎨 Responsive UI: Clean and user-friendly interface using CSS.

### 🖼 Screenshots

Task List View <img width="1557" height="596" alt="image" src="https://github.com/user-attachments/assets/747c9b8a-05b6-4c89-b4ae-e869eaa95f04" />



Edit & Complete Task <img width="1572" height="556" alt="image" src="https://github.com/user-attachments/assets/81d51fa9-7c6a-481b-9977-3a434474c610" />



### 🛠 Technologies Used

React

TypeScript

CSS for styling

Optional: Any state management library (Redux, Zustand) for advanced use

### 📂 Folder Structure
src/
│
├─ components/
│   ├─ TaskList.tsx       # Renders the list of tasks
│   ├─ TaskItem.tsx       # Single task item with actions
│   └─ AddTaskForm.tsx    # Form to add new tasks
│
├─ App.tsx
├─ index.tsx
└─ styles.css

### ⚡ Getting Started
Prerequisites

Node.js v16+

npm or yarn

Installation

Clone the repository:

git clone https://github.com/your-username/task-management-app.git
cd task-management-app


Install dependencies:

npm install
# or
yarn install


Start the development server:

npm start
# or
yarn start


Visit http://localhost:3000 in your browser.

### 🛠 Usage

Add a Task: Enter the title → Click Add

Mark Complete: Click checkbox or Complete button

Edit Task: Click Edit, update title, and save

Delete Task: Click Delete button

### 🔹 Component Overview
Component	Description
TaskList	Displays the list of all tasks
TaskItem	Represents a single task with edit/delete options
AddTaskForm	Input field + button to add new tasks
### 🤝 Contributing

Contributions are welcome!

Fork the repository

Create your branch (git checkout -b feature/new-feature)

Commit your changes (git commit -m 'Add new feature')

Push to the branch (git push origin feature/new-feature)

Open a Pull Request

### 📄 License

This project is licensed under the MIT License.
