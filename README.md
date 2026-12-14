<!-- ═══════════ ANIMATED HEADER ═══════════ -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:8b7cff,100:22d3ee&height=200&section=header&text=Tasks&fontSize=72&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=To-Do%20App%20with%20Local%20Storage&descAlignY=58&descSize=20" alt="Tasks header" width="100%" />
</p>

<p align="center">
  <a href="https://github.com/Amaan-Naleem/todo-local-storage">
    <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=22&duration=3000&pause=800&color=8B7CFF&center=true&vCenter=true&width=600&lines=Add.+Complete.+Organise.;Saved+in+your+browser+with+localStorage;No+backend.+No+database.+Just+JavaScript." alt="Typing animation" />
  </a>
</p>

<p align="center">
  <a href="https://amaan-naleem.github.io/todo-local-storage/"><img src="https://img.shields.io/badge/Live%20Demo-Open%20App-8b7cff?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live demo" /></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

<p align="center">
  <img src="https://img.shields.io/github/last-commit/Amaan-Naleem/todo-local-storage?style=flat-square&color=22d3ee" alt="Last commit" />
  <img src="https://img.shields.io/github/repo-size/Amaan-Naleem/todo-local-storage?style=flat-square&color=8b7cff" alt="Repo size" />
  <img src="https://img.shields.io/badge/dependencies-0-4ade80?style=flat-square" alt="Zero dependencies" />
</p>

<br />

<!-- ═══════════ PREVIEW ═══════════ -->
<p align="center">
  <img src="screenshot.png" alt="App preview" width="720" />
</p>

---

## ✨ About

**Tasks** is a fast, offline-ready to-do app built with **vanilla HTML, CSS and JavaScript**: no frameworks, no libraries, no backend.
Every task is saved in the browser with the **Web Storage API (localStorage)**, so your list is still there after a refresh or a browser restart.

The project focuses on clean data handling: a dedicated storage layer, validation of every saved or imported task, and XSS-safe rendering.

---

## 🚀 Features

<table>
  <tr>
    <td>📝 <b>Smart tasks</b><br/>Priority (Low / Medium / High) and optional due dates</td>
    <td>✅ <b>Complete &amp; edit</b><br/>Tick off, edit inline, delete with Undo</td>
  </tr>
  <tr>
    <td>🔍 <b>Filter &amp; search</b><br/>All / Active / Done with live search</td>
    <td>📊 <b>Progress tracking</b><br/>Progress bar, overdue and due-today badges</td>
  </tr>
  <tr>
    <td>💾 <b>Backup</b><br/>Export / import tasks as JSON</td>
    <td>🌗 <b>Themes</b><br/>Dark / light mode, remembered between visits</td>
  </tr>
  <tr>
    <td>🧹 <b>Clean up</b><br/>Clear all completed tasks at once</td>
    <td>📱 <b>Responsive</b><br/>Works on desktop, tablet and mobile</td>
  </tr>
</table>

---

## 🛠️ Tech Stack

<p align="left">
  <img src="https://skillicons.dev/icons?i=html,css,js,git,github,vscode" alt="Tech stack icons" />
</p>

| Technology | Used for |
|---|---|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Custom properties, grid, flexbox, glassmorphism, animations |
| **JavaScript (ES6+)** | State, validation, CRUD logic, rendering |
| **localStorage** | Saving tasks and theme in the browser |
| **JSON** | Storing data and import / export backups |

---

## ⚙️ How It Works

Every action follows one simple flow:

```mermaid
flowchart LR
    A([👆 User action]) --> B[Update state]
    B --> C[(💾 localStorage)]
    C --> D[🖥️ Re-render list]
    D -.-> A
```

| File | Role |
|---|---|
| `js/store.js` | **Storage layer**: the only file that reads / writes localStorage |
| `js/app.js` | **Logic**: state, validation, add / edit / delete, rendering |
| `css/style.css` | **Styling**: layout, animations, light / dark themes |
| `index.html` | **Structure**: page layout |

<details>
<summary><b>📦 Data format (click to expand)</b></summary>
<br/>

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

| Key | Value |
|---|---|
| `todo.v1.tasks` | Array of task objects |
| `todo.v1.theme` | `"dark"` or `"light"` |

</details>

<details>
<summary><b>🔒 Data safety (click to expand)</b></summary>
<br/>

- Corrupted or missing data falls back to an empty list instead of crashing
- Every task is validated when it is loaded or imported
- Titles are rendered with `textContent`, so typed HTML or scripts are shown as plain text (XSS-safe)
- Storage-full errors are caught and shown to the user

</details>

---

## 📁 Project Structure

```
todo-local-storage/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── store.js
│   └── app.js
└── README.md
```

---

## 💻 Run Locally

```bash
git clone https://github.com/Amaan-Naleem/todo-local-storage.git
cd todo-local-storage
```

Open `index.html` in your browser, or use the **Live Server** extension in VS Code.
No install, no build step.

---

## 👨‍💻 Author

<p align="left">
  <b>Amaan Naleem</b><br/>
  Software Engineering Undergraduate<br/><br/>
  <a href="https://github.com/Amaan-Naleem"><img src="https://img.shields.io/badge/GitHub-Amaan--Naleem-181717?style=for-the-badge&logo=github" alt="GitHub" /></a>
</p>

<p align="center">⭐ If you like this project, give it a star!</p>

<!-- ═══════════ ANIMATED FOOTER ═══════════ -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:22d3ee,100:8b7cff&height=120&section=footer" alt="Footer" width="100%" />
</p>
