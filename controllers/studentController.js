const Student = require("../models/Student");

// CREATE
exports.addStudent = async (req, res) => {
const student = await Student.create(req.body);
res.json(student);
};

// READ
exports.getStudents = async (req, res) => {
const students = await Student.find();
res.json(students);
};

// DELETE
exports.deleteStudent = async (req, res) => {
await Student.findByIdAndDelete(req.params.id);
res.json({ message: "Student Deleted" });
};
