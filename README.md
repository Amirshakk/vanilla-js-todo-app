# Vanilla JS Todo App

A modern, accessible, and feature-rich todo application built with vanilla JavaScript (ES6+), demonstrating DOM manipulation, localStorage persistence, and Fetch API integration.

## ✨ Features

- ✅ **CRUD Operations**: Create, Read, Update (toggle), Delete todos
- 💾 **LocalStorage Persistence**: Todos are saved automatically and persist across sessions
- 🌐 **Fetch API Integration**: Load demo todos from JSONPlaceholder API
- 🎯 **Filtering**: View All, Active, or Completed todos
- 🎨 **Modern UI**: Clean, responsive design with dark mode support
- ♿ **Accessible**: Semantic HTML, ARIA labels, keyboard navigation
- 📱 **Responsive**: Works beautifully on mobile, tablet, and desktop
- 🚀 **Performance**: Optimized rendering and animations

## 🛠️ Technologies Used

- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern CSS with custom properties, grid, flexbox
- **JavaScript (ES6+)**: Classes, arrow functions, async/await, destructuring
- **Web APIs**:
  - DOM Manipulation
  - LocalStorage API
  - Fetch API
  - Web Animations API

## 🚀 Getting Started

### Installation

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. No build tools or dependencies required!

### Usage

**Add a Todo:**
- Type your task in the input field and press Enter or click "Add Task"

**Mark as Complete:**
- Click the checkbox next to any todo

**Delete a Todo:**
- Click the 🗑️ delete button

**Filter Todos:**
- Use the All/Active/Completed tabs to filter your view

**Load Demo Todos:**
- Click "Load Demo Todos" to fetch sample todos from an API

**Clear All:**
- Click "Clear All" to delete all todos (with confirmation)

## 📁 Project Structure

```
vanilla-js-todo-app/
├── index.html          # Main HTML file
├── css/
│   ├── main.css        # Main CSS entry point (imports + theme)
│   ├── base.css        # CSS reset, variables, typography
│   ├── components.css  # Buttons, cards, todos, badges
│   ├── layout.css      # Header, footer, hero, grid
│   └── utilities.css   # Utility classes
├── js/
│   └── app.js          # Main JavaScript application
└── README.md           # This file
```

## 🎯 Key Concepts Demonstrated

### DOM Manipulation
- Dynamic element creation and removal
- Event delegation
- Class and attribute manipulation
- Accessible ARIA states

### LocalStorage
- Serialize/deserialize data with JSON
- Automatic persistence
- Error handling

### Fetch API
- Async/await syntax
- Error handling
- Loading states
- Integration with external APIs

### ES6+ Features
- Classes and constructors
- Arrow functions
- Template literals
- Destructuring
- Array methods (map, filter, find, some)
- Modules (optional export for testing)

## 🎨 Customization

### Colors
Edit CSS custom properties in `css/main.css`:
```css
:root {
  --primary: #2563eb;  /* Main brand color */
  --success: #10b981;  /* Success/complete color */
  --danger: #ef4444;   /* Delete/error color */
  /* ... */
}
```

### Font
Change the font family in `css/base.css` and update the Google Fonts link in `index.html`.

## 🔧 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

Requires ES6+ support and modern CSS features.

## 📝 License

Free to use for learning and personal projects.

## 🤝 Contributing

Feel free to fork, modify, and use this project for learning purposes!

---

**Built with ❤️ using Vanilla JavaScript**
