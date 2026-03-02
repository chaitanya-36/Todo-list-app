# 📝 Todo App (Vanilla JavaScript)

A simple and clean Todo application built using **HTML, CSS, and Vanilla JavaScript**.

This project focuses on understanding core JavaScript concepts like:

- DOM manipulation
- Event handling
- State management
- Event bubbling
- Local Storage
- Data structure design

---

## 🚀 Features

- ✅ Add new tasks
- 🗑 Delete tasks
- ✔ Toggle task completion
- 💾 Persistent storage using localStorage
- 🔄 Automatic UI re-rendering based on state
- 🧠 Clean separation of data and UI logic

---

## 🏗 Project Structure

The app follows a simple state-driven architecture:

Data (Array of Objects) → Save to localStorage → Render UI

### Example Data Structure:

```js
[
  { text: "Study JavaScript", completed: false },
  { text: "Go to Gym", completed: true }
]