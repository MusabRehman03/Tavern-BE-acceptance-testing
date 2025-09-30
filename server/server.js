const express = require("express");
const app = express();
app.use(express.json());

let employees = [
  { id: 1, name: "Alice", job: "QA Engineer" },
  { id: 2, name: "Bob", job: "Developer" }
];

let projects = [
  { id: 1, title: "Automation Framework", owner: "Alice" }
];

// ---------------- Employees ----------------
app.get("/employees", (req, res) => {
  res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
  const emp = employees.find(e => e.id === parseInt(req.params.id));
  if (!emp) return res.status(404).json({ error: "Employee not found" });
  res.status(200).json(emp);
});

app.post("/employees", (req, res) => {
  if (!req.body.name || !req.body.job) {
    return res.status(400).json({ error: "Name and Job required" });
  }
  const newEmp = { id: employees.length + 1, ...req.body };
  employees.push(newEmp);

  // BUG: Wrong status code returned (401 instead of 201)
  res.status(401).json(newEmp);
});

app.put("/employees/:id", (req, res) => {
  const emp = employees.find(e => e.id === parseInt(req.params.id));
  if (!emp) return res.status(404).json({ error: "Employee not found" });

  emp.name = req.body.name || emp.name;
  emp.job = req.body.job || emp.job;

  res.status(200).json(emp);
});

app.delete("/employees/:id", (req, res) => {
  employees = employees.filter(e => e.id !== parseInt(req.params.id));
  res.status(204).send();
});

// ---------------- Projects ----------------
app.get("/projects", (req, res) => {
  res.status(200).json(projects);
});

app.post("/projects", (req, res) => {
  if (!req.body.title || !req.body.owner) {
    return res.status(400).json({ error: "Title and Owner required" });
  }
  const newProj = { id: projects.length + 1, ...req.body };
  projects.push(newProj);
  res.status(201).json(newProj);
});

app.put("/projects/:id", (req, res) => {
  const proj = projects.find(p => p.id === parseInt(req.params.id));
  if (!proj) return res.status(404).json({ error: "Project not found" });

  proj.title = req.body.title || proj.title;
  proj.owner = req.body.owner || proj.owner;

  res.status(200).json(proj);
});

app.delete("/projects/:id", (req, res) => {
  projects = projects.filter(p => p.id !== parseInt(req.params.id));
  res.status(204).send();
});

app.listen(3000, () => console.log("Mock API running on http://localhost:3000"));
