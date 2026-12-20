const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let tasks = [];
let id = 1;


app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});


app.post("/api/tasks", (req, res) => {
  let task = { id: id++, ...req.body, comments: "" };
  tasks.push(task);
  res.json(task);
});


app.put("/api/tasks/:id", (req, res) => {
  let task = tasks.find(t => t.id == req.params.id);
  if (task) task.status = req.body.status;
  res.json(task);
});


app.post("/api/tasks/:id/comment", (req, res) => {
  let task = tasks.find(t => t.id == req.params.id);
  if (task) task.comments += "<br>" + req.body.comment;
  res.json(task);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));