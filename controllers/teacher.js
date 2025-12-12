const Teacher = require('../models/TeacherModel');

exports.createTeacher = async (req, res) => {
    try {
        const { name, subject, desigantion, bio,image } = req.body;    
        const newTeacher = new Teacher({ name, subject, desigantion, bio,image });
        await newTeacher.save();
        res.status(201).json({ message: 'Teacher created Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
    

exports.getTeacher = async (req, res) => {
    try {
        const teachers = await Teacher.find();
        if(!teachers.length) return res.status(404).json({ message: 'No Teachers Found' });
        res.status(200).json({ message: 'Teachers Found Successfully', teachers });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.deleteTeacher = async (req, res) => {
    try {
        const id = req.params.id;
        const teacher = await Teacher.findByIdAndDelete(id);
        if(!teacher) return res.status(404).json({ message: 'No Teachers Found' });
        res.status(200).json({ message: 'Teacher deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.updateTeacher = async (req, res) => {
    try {
        const id = req.params.id;    
        const updatedTeacher = await Teacher.findByIdAndUpdate(id, req.body, { new: true });
        if(!updatedTeacher) return res.status(404).json({ message: 'No Teacher Found to Update' });
        res.status(200).json({ message: 'Teacher Updated Successfully', updatedTeacher });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};