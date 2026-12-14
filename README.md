# ✅ Tasks — To-Do App with Local Storage

A fast, offline-ready to-do app built with **vanilla HTML, CSS and JavaScript**.
Tasks are saved in the browser using **localStorage**, so they stay after a reload — no backend or database needed.

🔗 **Live demo:** https://amaan-naleem.github.io/todo-local-storage/

![Screenshot](screenshot.png)

## Features
- Add tasks with priority (Low / Medium / High) and optional due date
- Mark complete, edit, and delete
- Filter by All / Active / Done + live search
- Progress bar with overdue / due-today indicators
- Clear completed tasks
- Export / import tasks as a JSON backup
- Dark / light theme, saved between visits
- Responsive design

## Tech Stack
- HTML5
- CSS3 (custom properties, grid, flexbox, glassmorphism)
- JavaScript (ES6+)
- Web Storage API (localStorage)

## How It Works
Every action follows one flow:

```
user action → update state → save to localStorage → re-render
```

| File | Purpose |
|------|---------|
| `js/store.js` | Storage layer — the only file that reads/writes localStorage |
| `js/app.js` | App logic — state, validation, add / edit / delete, rendering |
| `css/style.css` | Styling and light/dark themes |
| `index.html` | Page structure |

### Data format
Tasks are saved under the key `todo.v1.tasks`:
```json
{
  "id": "k3x9a1b2c3d4",
  "title": "Read JMS chapter",
  "done": false,
  "priority": "high",
  "due": "2026-12-20",
  "createdAt": 1765700000000
}
```

## Run Locally
```bash
git clone https://github.com/Amaan-Naleem/todo-local-storage.git
cd todo-local-storage
```
Open `index.html` in your browser, or use the **Live Server** extension in VS Code.

## Author
**Amaan Naleem** — [GitHub](https://github.com/Amaan-Naleem)
