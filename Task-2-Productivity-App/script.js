(() => {
  "use strict";

  const STORAGE_KEY = "focusflow_tasks_v1";
  const THEME_KEY = "focusflow_theme_v1";
  const $ = (selector) => document.querySelector(selector);

  const taskList = $("#taskList");
  const emptyState = $("#emptyState");
  const modal = $("#taskModal");
  const taskForm = $("#taskForm");
  const toast = $("#toast");

  let tasks = loadTasks();
  let currentFilter = "all";
  let currentCategory = "";
  let searchTerm = "";
  let toastTimer;

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter(task =>
        task && typeof task.id === "string" &&
        typeof task.title === "string" &&
        ["Work", "Personal", "Study"].includes(task.category)
      ) : [];
    } catch (error) {
      console.error("Could not read saved tasks:", error);
      return [];
    }
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error("Could not save tasks:", error);
      showToast("Unable to save. Check your browser storage settings.");
      return false;
    }
  }

  function makeId() {
    return window.crypto && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(`${dateString}T00:00:00`);
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  function isOverdue(task) {
    if (!task.dueDate || task.completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(`${task.dueDate}T00:00:00`) < today;
  }

  function getVisibleTasks() {
    return tasks.filter(task => {
      const matchesFilter = currentFilter === "all" ||
        (currentFilter === "active" && !task.completed) ||
        (currentFilter === "completed" && task.completed);
      const matchesCategory = !currentCategory || task.category === currentCategory;
      const text = `${task.title} ${task.notes || ""} ${task.category}`.toLowerCase();
      return matchesFilter && matchesCategory && text.includes(searchTerm);
    }).sort((a, b) => {
      if (a.completed !== b.completed) return Number(a.completed) - Number(b.completed);
      if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      if (a.dueDate) return -1;
      if (b.dueDate) return 1;
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }

  function render() {
    const visible = getVisibleTasks();
    const completed = tasks.filter(task => task.completed).length;
    const active = tasks.length - completed;
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    $("#allCount").textContent = tasks.length;
    $("#activeCount").textContent = active;
    $("#completedCount").textContent = completed;
    $("#totalMetric").textContent = tasks.length;
    $("#activeMetric").textContent = active;
    $("#completedMetric").textContent = completed;
    $("#progressMetric").textContent = `${progress}%`;
    $("#progressFill").style.width = `${progress}%`;
    $("#visibleCount").textContent = visible.length;
    $("#footerCount").textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;

    const heading = currentCategory ? `${currentCategory} tasks` :
      ({ all: "All tasks", active: "Active tasks", completed: "Completed tasks" }[currentFilter]);
    $("#listHeading").childNodes[0].textContent = `${heading} `;

    document.querySelectorAll("[data-filter]").forEach(button => {
      button.classList.toggle("active", button.classList.contains("nav-item") && button.dataset.filter === currentFilter);
      button.classList.toggle("selected", button.classList.contains("filter-pill") && button.dataset.filter === currentFilter);
    });
    document.querySelectorAll("[data-category]").forEach(button => {
      button.classList.toggle("active-category", button.dataset.category === currentCategory);
    });

    taskList.innerHTML = visible.map(task => {
      const categoryClass = `tag-${task.category.toLowerCase()}`;
      const date = task.dueDate
        ? `<span class="due-date ${isOverdue(task) ? "overdue" : ""}">${isOverdue(task) ? "Overdue · " : "Due · "}${escapeHTML(formatDate(task.dueDate))}</span>`
        : "";
      return `
        <article class="task-row ${task.completed ? "is-complete" : ""}" data-id="${escapeHTML(task.id)}">
          <button class="complete-toggle ${task.completed ? "checked" : ""}" data-action="toggle" aria-label="${task.completed ? "Mark as active" : "Mark as completed"}" title="Toggle completion">${task.completed ? "✓" : ""}</button>
          <div class="task-main">
            <div class="task-title">${escapeHTML(task.title)}</div>
            ${task.notes ? `<div class="task-notes">${escapeHTML(task.notes)}</div>` : ""}
          </div>
          <div class="task-meta"><span class="category-tag ${categoryClass}">${escapeHTML(task.category)}</span>${date}</div>
          <div class="task-actions">
            <button class="task-action" data-action="edit" aria-label="Edit task" title="Edit">✎</button>
            <button class="task-action delete" data-action="delete" aria-label="Delete task" title="Delete">⌫</button>
          </div>
        </article>`;
    }).join("");

    const hasTasks = visible.length > 0;
    emptyState.style.display = hasTasks ? "none" : "block";
    taskList.style.display = hasTasks ? "grid" : "none";
    if (!tasks.length) {
      $("#emptyTitle").textContent = "A clear space to start.";
      $("#emptyText").textContent = "Add your first task and turn your plans into progress.";
    } else {
      $("#emptyTitle").textContent = "Nothing here right now.";
      $("#emptyText").textContent = "Try another filter or search, or add a new task.";
    }
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function openModal(task = null) {
    taskForm.reset();
    $("#taskId").value = task ? task.id : "";
    $("#taskTitle").value = task ? task.title : "";
    $("#taskCategory").value = task ? task.category : (currentCategory || "Work");
    $("#taskDueDate").value = task ? (task.dueDate || "") : "";
    $("#taskNotes").value = task ? (task.notes || "") : "";
    $("#modalTitle").textContent = task ? "Edit task" : "Create a task";
    $("#saveTaskButton").textContent = task ? "Save changes" : "Save task";
    modal.hidden = false;
    setTimeout(() => $("#taskTitle").focus(), 0);
  }

  function closeModal() {
    modal.hidden = true;
  }

  function addTask(title, category, dueDate = "", notes = "") {
    tasks.push({
      id: makeId(), title: title.trim(), category, dueDate, notes: notes.trim(),
      completed: false, createdAt: Date.now()
    });
    saveToLocalStorage();
    render();
  }

  function handleQuickAdd(event) {
    event.preventDefault();
    const input = $("#quickTaskInput");
    const title = input.value.trim();
    if (!title) {
      input.focus();
      return;
    }
    addTask(title, $("#quickCategory").value);
    input.value = "";
    input.focus();
    showToast("Task added successfully.");
  }

  function handleTaskSubmit(event) {
    event.preventDefault();
    const id = $("#taskId").value;
    const title = $("#taskTitle").value.trim();
    if (!title) return;
    const details = {
      title,
      category: $("#taskCategory").value,
      dueDate: $("#taskDueDate").value,
      notes: $("#taskNotes").value.trim()
    };
    if (id) {
      const task = tasks.find(item => item.id === id);
      if (task) Object.assign(task, details);
      showToast("Task updated.");
    } else {
      tasks.push({ id: makeId(), ...details, completed: false, createdAt: Date.now() });
      showToast("Task created.");
    }
    saveToLocalStorage();
    render();
    closeModal();
  }

  function handleTaskAction(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const row = button.closest("[data-id]");
    const task = tasks.find(item => item.id === row.dataset.id);
    if (!task) return;

    if (button.dataset.action === "toggle") {
      task.completed = !task.completed;
      saveToLocalStorage();
      render();
      showToast(task.completed ? "Nice work — task completed!" : "Task moved back to active.");
    } else if (button.dataset.action === "edit") {
      openModal(task);
    } else if (button.dataset.action === "delete") {
      if (window.confirm(`Delete "${task.title}"? This cannot be undone.`)) {
        tasks = tasks.filter(item => item.id !== task.id);
        saveToLocalStorage();
        render();
        showToast("Task deleted.");
      }
    }
  }

  function setFilter(filter) {
    currentFilter = filter;
    currentCategory = "";
    render();
  }

  document.querySelectorAll(".nav-item, .filter-pill").forEach(button => {
    button.addEventListener("click", () => setFilter(button.dataset.filter));
  });

  document.querySelectorAll(".category-item").forEach(button => {
    button.addEventListener("click", () => {
      currentCategory = currentCategory === button.dataset.category ? "" : button.dataset.category;
      currentFilter = "all";
      render();
    });
  });

  $("#quickAddForm").addEventListener("submit", handleQuickAdd);
  $("#taskForm").addEventListener("submit", handleTaskSubmit);
  taskList.addEventListener("click", handleTaskAction);
  $("#addTaskButton").addEventListener("click", () => openModal());
  $("#emptyAddButton").addEventListener("click", () => openModal());
  $("#closeModal").addEventListener("click", closeModal);
  $("#cancelModal").addEventListener("click", closeModal);
  modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) closeModal(); });
  $("#searchInput").addEventListener("input", event => {
    searchTerm = event.target.value.trim().toLowerCase();
    render();
  });

  const themeToggle = $("#themeToggle");
  function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeToggle.textContent = theme === "dark" ? "☼" : "◐";
    themeToggle.title = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  }
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  $("#todayLabel").textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric"
  }).toUpperCase();

  render();
})();
