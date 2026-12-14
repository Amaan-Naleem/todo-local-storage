"use strict";

// ── 1. Get the HTML elements ──
const form = document.getElementById("addForm");
const titleInput = document.getElementById("titleInput");
const priorityInput = document.getElementById("priorityInput");
const dueInput = document.getElementById("dueInput");
const list = document.getElementById("list");
const empty = document.getElementById("empty");

// ── 2. Priority names to show on screen ──
const PRIORITY_LABELS = { low: "Low", med: "Medium", high: "High" };

// ── 3. State: the task list in memory (loaded from storage) ──
let tasks = store.loadTasks();

// ── 4. Make a unique id for each task ──
function makeId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ── 5. Build one task row (<li>) ──
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task";
  li.dataset.id = task.id;
  li.dataset.prio = task.priority;
  if (task.done) li.classList.add("done");

  // checkbox
  const check = document.createElement("button");
  check.type = "button";
  check.className = "check";
  check.setAttribute("aria-label", "Toggle complete");
  check.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // title + meta
  const body = document.createElement("div");
  body.className = "body";

  const title = document.createElement("p");
  title.className = "title";
  title.textContent = task.title;

  const meta = document.createElement("div");
  meta.className = "meta";

  const prio = document.createElement("span");
  prio.className = "prio";
  prio.textContent = PRIORITY_LABELS[task.priority];
  meta.appendChild(prio);

  if (task.due) {
    const due = document.createElement("span");
    due.className = "due";
    due.textContent = "Due " + new Date(task.due + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
    meta.appendChild(due);
  }

  body.append(title, meta);

  // edit + delete buttons (they will work in a later step)
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.innerHTML = `
    <button type="button" class="icon-btn edit" aria-label="Edit task">
      <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
    </button>
    <button type="button" class="icon-btn del" aria-label="Delete task">
      <svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
    </button>`;

  li.append(check, body, actions);
  return li;
}

// ── 6. Draw the whole list on screen ──
function render() {
  list.innerHTML = "";
  tasks.forEach((task) => list.appendChild(createTaskElement(task)));
  empty.textContent = tasks.length === 0 ? "No tasks yet. Add one above." : "";
}

// ── 7. Save + redraw ──
function commit() {
  store.saveTasks(tasks);
  render();
}

// ── 8. Add a new task ──
function addTask(title, priority, due) {
  tasks.unshift({
    id: makeId(),
    title: title,
    done: false,
    priority: priority,
    due: due,
    createdAt: Date.now(),
  });
  commit();
}

// ── 9. When the form is submitted ──
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  addTask(title, priorityInput.value, dueInput.value);

  form.reset();
  priorityInput.value = "med";
  titleInput.focus();
});

// ── 10. Start the app ──
render();
// ── 11. Mark a task done / not done ──
function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (!task) return;
  task.done = !task.done;
  commit();
}

// ── 12. Delete a task ──
function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  commit();
}

// ── 13. One click listener for the whole list ──
list.addEventListener("click", (e) => {
  const li = e.target.closest(".task");
  if (!li) return;

  const id = li.dataset.id;

  if (e.target.closest(".check")) toggleTask(id);
  else if (e.target.closest(".del")) deleteTask(id);
});