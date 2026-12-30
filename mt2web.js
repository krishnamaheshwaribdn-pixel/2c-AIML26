
const express = require('express');

const app = express();

app.use(express.json());


let employees = [
    { id: 1, name: "krishna", salary: 25000 },
    { id: 2, name: "amit", salary: 30000 },
    { id: 3, name: "Priya", salary: 35000 }
];

app.get('/employees', (req, res) => {
    res.json(employees);
});

app.post('/employees', (req, res) => {
    const employee = req.body;
    employees.push(employee);

    res.send("Employee added successfully");
});

app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.salary = req.body.salary;

        res.send("Employee updated successfully");
    } else {
        res.status(404).send("Employee not found");
    }
});

app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    employees = employees.filter(emp => emp.id !== id);

    res.send("Employee deleted successfully");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
