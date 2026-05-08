const express = require("express");

const mongoose = require("mongoose");

const app = express();

app.use(express.json());

app.use(express.static("public"));



// MongoDB Connection

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")

    .then(() => {
        console.log("MongoDB Connected");
    })

    .catch((err) => {
        console.log(err);
    });



// Schema

const studentSchema = new mongoose.Schema({

    id: Number,

    name: String,

    course: String

});



// Model

const Student = mongoose.model("Student", studentSchema);




// GET ALL STUDENTS

app.get("/students", async (req, res) => {

    const students = await Student.find();

    res.json(students);

});




// ADD STUDENT

app.post("/students", async (req, res) => {

    const student = new Student({

        id: req.body.id,

        name: req.body.name,

        course: req.body.course

    });

    await student.save();

    res.json({
        message: "Student Added Successfully"
    });

});




// UPDATE STUDENT

app.put("/students/:id", async (req, res) => {

    await Student.updateOne(

        { id: req.params.id },

        {
            name: req.body.name,

            course: req.body.course
        }

    );

    res.json({
        message: "Student Updated Successfully"
    });

});




// DELETE STUDENT

app.delete("/students/:id", async (req, res) => {

    await Student.deleteOne({

        id: req.params.id

    });

    res.json({
        message: "Student Deleted Successfully"
    });

});




// START SERVER

app.listen(3000, () => {

    console.log("Server running on port 3000");

});