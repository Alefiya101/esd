const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static("public"));

let students = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Sara" }
];


// GET
app.get("/students", (req, res) => {
    res.json(students);
});


// POST
app.post("/students", (req, res) => {

    const newStudent = req.body;

    students.push(newStudent);

    res.json({
        message: "Student Added",
        data: newStudent
    });
});


// PUT
app.put("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.map(student =>

        student.id === id

            ? { ...student, name: req.body.name }

            : student
    );

    res.json({
        message: "Student Updated"
    });
});


// DELETE
app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(student =>
        student.id !== id
    );

    res.json({
        message: "Student Deleted"
    });
});



app.listen(3000, () => {
    console.log("Server running on port 3000");
});