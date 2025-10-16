const quotes = [
  "🌞 Every day is a fresh start! 😃",
  "💪 Believe you can and you’re halfway there! 😊",
  "🌈 You’re stronger than you think! 🤩",
  "🌻 Keep going — you’re doing great! 😄",
  "✨ Small steps lead to big achievements! 😁",
  "🌸 Be the reason someone smiles today! 🥰",
  "🔥 Don’t stop until you’re proud! 😎",
  "🌼 You are capable of amazing things! 🤗",
  "🌟 Shine bright like the star you are! 😇",
  "💖 Spread kindness wherever you go! 😋",
  "🎯 Focus on the positive and move forward! 😌",
  "🌈 Happiness is a choice, choose it today! 🤓",
  "🌞 Start your day with a grateful heart! 😺",
  "💪 You are stronger than yesterday! 😸",
  "✨ Believe in miracles and yourself! 😹",
  "🌻 Every challenge makes you stronger! 😻",
  "🌸 Bloom where you are planted! 😼",
  "🌟 Dream big and take action! 😽",
  "🔥 Keep your spirits high and shine! 🙀",
  "💖 Positivity is contagious, share it! 😿",
  "🌈 Every moment is a fresh opportunity! 😾",
  "🌼 Embrace the journey, enjoy the ride! 🐶",
  "🎯 Success starts with self-belief! 🐱",
  "🌞 Your smile can light up the world! 🐭",
  "✨ Magic happens when you believe! 🐹",
  "🌸 Spread love and happiness today! 🐰",
  "💪 Never give up, keep pushing forward! 🦊",
  "🌟 You have the power to change your life! 🐻",
  "🔥 Stay focused, stay motivated, shine! 🐼",
  "🌈 Today is your day to sparkle! 🐨",
  "💫 Let your dreams guide you to greatness! 🐯"
];

// Show random quote on load
window.onload = () => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote").textContent = randomQuote;
  populateTimeDropdowns();
  checkTaskTimes(); // check immediately
  setInterval(checkTaskTimes, 60000); // then every minute
};

// Populate hour and minute dropdowns
function populateTimeDropdowns() {
  const hourSelect = document.getElementById("hourSelect");
  const minuteSelect = document.getElementById("minuteSelect");

  for (let h = 0; h < 24; h++) {
    hourSelect.innerHTML += `<option value="${h.toString().padStart(2,"0")}">${h.toString().padStart(2,"0")}</option>`;
  }

  for (let m = 0; m < 60; m++) {
    minuteSelect.innerHTML += `<option value="${m.toString().padStart(2,"0")}">${m.toString().padStart(2,"0")}</option>`;
  }
}

// Add task
document.getElementById("addBtn").addEventListener("click", addTask);
document.getElementById("clearAll").addEventListener("click", clearAllTasks);

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const hourSelect = document.getElementById("hourSelect");
  const minuteSelect = document.getElementById("minuteSelect");

  const hour = hourSelect.value;
  const minute = minuteSelect.value;
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const taskTime = `${hour}:${minute}`;
  const li = document.createElement("li");
  li.classList.add("pending");
  li.innerHTML = `<span>${taskTime} - ${taskText}</span>`;
  li.dataset.time = taskTime;

  // Buttons container
  const btnContainer = document.createElement("div");
  btnContainer.classList.add("task-buttons");

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.classList.add("done-btn");

  doneBtn.onclick = () => {
    li.classList.remove("pending", "overdue", "task-due");
    li.classList.add("completed");

    btnContainer.innerHTML = "";

    const completedLabel = document.createElement("span");
    completedLabel.classList.add("completed-label");
    completedLabel.textContent = "✔ Completed";

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => li.remove();

    btnContainer.appendChild(completedLabel);
    btnContainer.appendChild(deleteBtn);
  };

  btnContainer.appendChild(doneBtn);
  li.appendChild(btnContainer);
  document.getElementById("taskList").appendChild(li);

  // Clear input and reset dropdowns
  taskInput.value = "";
  hourSelect.selectedIndex = 0;
  minuteSelect.selectedIndex = 0;

  // Immediately check task times to mark overdue if necessary
  checkTaskTimes();
}

// Clear all tasks
function clearAllTasks() {
  document.getElementById("taskList").innerHTML = "";
}

// Check task times for near & overdue
function checkTaskTimes() {
  const tasks = document.querySelectorAll("#taskList li.pending");
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  tasks.forEach(task => {
    const [hour, minute] = task.dataset.time.split(":").map(Number);
    const taskTimeInMinutes = hour * 60 + minute;
    const diff = taskTimeInMinutes - currentTime;

    if (diff < 0) {
      // Time passed → mark overdue
      task.classList.remove("task-due");
      task.classList.add("overdue");
    } else if (diff <= 5) {
      // Near time → pulse
      task.classList.remove("overdue");
      task.classList.add("task-due");
      // Optional alert
       alert(`⏰ Time to complete your task: "${task.textContent.split('-')[1].trim()}"`);
    } else {
      // Not near, not overdue
      task.classList.remove("overdue");
      task.classList.remove("task-due");
    }
  });
}
