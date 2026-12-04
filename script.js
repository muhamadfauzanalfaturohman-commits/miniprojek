
// ================================
// GREETING AND DATE TIME
// ================================

const greetingText = document.getElementById("greetingText");
const dateTime = document.getElementById("dateTime");
const nameInput = document.getElementById("nameInput");
const saveName = document.getElementById("saveName");

let userName = localStorage.getItem("userName") || "";

nameInput.value = userName;

function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();

    let greeting;

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }

    greetingText.textContent =
        `${greeting}${userName ? ", " + userName : "!"}`;

    dateTime.textContent = now.toLocaleString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

saveName.addEventListener("click", () => {
    userName = nameInput.value.trim();

    localStorage.setItem("userName", userName);

    updateGreeting();
});

updateGreeting();
setInterval(updateGreeting, 1000);


// ================================
// FOCUS TIMER
// ================================

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

startBtn.addEventListener("click", () => {
    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Time is up! Take a break.");
        }
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = 25 * 60;
    updateTimer();
});

updateTimer();


// ================================
// TO-DO LIST
// ================================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.done) {
            li.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        checkbox.addEventListener("change", () => {
            tasks[index].done = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const span = document.createElement("span");
        span.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", () => {
            const newText = prompt("Edit your task:", task.text);

            if (newText === null) return;

            const updatedText = newText.trim();

            if (!updatedText) {
                alert("Task cannot be empty.");
                return;
            }

            const duplicate = tasks.some((item, i) =>
                i !== index &&
                item.text.toLowerCase() === updatedText.toLowerCase()
            );

            if (duplicate) {
                alert("This task already exists!");
                return;
            }

            tasks[index].text = updatedText;
            saveTasks();
            renderTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        actions.append(editBtn, deleteBtn);
        li.append(checkbox, span, actions);

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    // Prevent duplicate tasks
    const duplicate = tasks.some(task =>
        task.text.toLowerCase() === text.toLowerCase()
    );

    if (duplicate) {
        alert("This task already exists!");
        return;
    }

    tasks.push({
        text: text,
        done: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

renderTasks();


// ================================
// QUICK LINKS
// ================================

const linkName = document.getElementById("linkName");
const linkUrl = document.getElementById("linkUrl");
const addLinkBtn = document.getElementById("addLinkBtn");
const quickLinks = document.getElementById("quickLinks");

let links = JSON.parse(localStorage.getItem("links")) || [];

function saveLinks() {
    localStorage.setItem("links", JSON.stringify(links));
}

function renderLinks() {
    quickLinks.innerHTML = "";

    links.forEach((link, index) => {
        const container = document.createElement("div");
        container.className = "quick-link";

        const anchor = document.createElement("a");
        anchor.textContent = link.name;
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";

        deleteBtn.addEventListener("click", () => {
            links.splice(index, 1);
            saveLinks();
            renderLinks();
        });

        container.append(anchor, deleteBtn);
        quickLinks.appendChild(container);
    });
}

function addLink() {
    const name = linkName.value.trim();
    let url = linkUrl.value.trim();

    if (!name || !url) {
        alert("Please fill in both fields!");
        return;
    }

    if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
    }

    try {
        const parsedUrl = new URL(url);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            throw new Error("Invalid protocol");
        }

        url = parsedUrl.href;
    } catch {
        alert("Please enter a valid website URL!");
        return;
    }

    links.push({
        name: name,
        url: url
    });

    saveLinks();
    renderLinks();

    linkName.value = "";
    linkUrl.value = "";
}

addLinkBtn.addEventListener("click", addLink);

renderLinks();


// ================================
// DARK MODE
// ================================

const themeToggle = document.getElementById("themeToggle");

let darkMode = localStorage.getItem("darkMode") === "true";

function updateTheme() {
    document.body.classList.toggle("dark", darkMode);

    themeToggle.textContent = darkMode
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
}

themeToggle.addEventListener("click", () => {
    darkMode = !darkMode;

    localStorage.setItem("darkMode", darkMode);

    updateTheme();
});

updateTheme();
