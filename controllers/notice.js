const Notice = require('../models/NoticeModel');

exports.createNotice = async (req, res) => {
    try {
        const { title, description, date, category } = req.body;    
        const newNotice = new Notice({ title, description, date, category });
        await newNotice.save();
        res.status(201).json({ message: 'Notice created Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
    

exports.getNotice = async (req, res) => {
    try {
        const notices = await Notice.find();
        if(!notices.length) return res.status(404).json({ message: 'No Notices Found' });
        res.status(200).json({ message: 'Notices Found Successfully', notices });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.deleteNotice = async (req, res) => {
    try {
        const id = req.params.id;
        const notice = await Notice.findByIdAndDelete(id);
        if(!notice) return res.status(404).json({ message: 'No Notices Found' });
        res.status(200).json({ message: 'Notice deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.updateNotice = async (req, res) => {
    try {
        const id = req.params.id;    
        const updatedNotice = await Notice.findByIdAndUpdate(id, req.body, { new: true });
        if(!updatedNotice) return res.status(404).json({ message: 'No Notice Found to Update' });
        res.status(200).json({ message: 'Notice Updated Successfully', updatedNotice });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};