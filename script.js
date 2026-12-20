let user = "";

function login() {
  user = document.getElementById("username").value;
  if (!user) return alert("Peru podu Kaviya!");
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("board").style.display = "block";
  document.getElementById("welcome").innerText = "Hi " + user + " 👋";
  loadTasks();
}

async function loadTasks() {
  let res = await fetch("/api/tasks");
  let tasks = await res.json();
  document.getElementById("todo").innerHTML = "";
  document.getElementById("progress").innerHTML = "";
  document.getElementById("done").innerHTML = "";

  tasks.forEach(t => {
    let div = document.createElement("div");
    div.className = "task-card";
    div.innerHTML = `
      <b>${t.title}</b><br>
      Assign: ${t.assignTo}<br>
      <small>${t.comments || ""}</small><br><br>
      <input placeholder="Comment..." id="c${t.id}">
      <button onclick="addComment(${t.id})">Comment</button><br><br>
      <button onclick="moveTask(${t.id}, 'progress')">▶ In Progress</button>
      <button onclick="moveTask(${t.id}, 'done')">✔ Done</button>
    `;
    if (t.status === "todo") document.getElementById("todo").appendChild(div);
    if (t.status === "progress") document.getElementById("progress").appendChild(div);
    if (t.status === "done") document.getElementById("done").appendChild(div);
  });
}

async function addTask() {
  let title = document.getElementById("taskInput").value;
  let assignTo = document.getElementById("assignInput").value;
  if (!title) return alert("Task ezhudhu!");

  await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, assignTo, status: "todo" })
  });
  document.getElementById("taskInput").value = "";
  loadTasks();
}

async function moveTask(id, status) {
  await fetch("/api/tasks/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status })
  });
  loadTasks();
}

async function addComment(id) {
  let comment = document.getElementById("c" + id).value;
  await fetch("/api/tasks/" + id + "/comment", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ comment: user + ": " + comment })
  });
  loadTasks();
}