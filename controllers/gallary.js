const Gallary = require('../models/GallaryModel');

exports.createGallary = async (req, res) => {
    try {
        const { title, imageUrl, date} = req.body;    
        const newGallary = new Gallary({ title, imageUrl, date });
        await newGallary.save();
        res.status(201).json({ message: 'Gallary created Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
    

exports.getGallary = async (req, res) => {
    try {
        const gallaries = await Gallary.find();
        if(!gallaries.length) return res.status(404).json({ message: 'No Gallaries Found' });
        res.status(200).json({ message: 'Gallaries Found Successfully', gallaries });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.deleteGallary = async (req, res) => {
    try {
        const id = req.params.id;
        const gallary = await Gallary.findByIdAndDelete(id);
        if(!gallary) return res.status(404).json({ message: 'No Gallary Found' });
        res.status(200).json({ message: 'Gallary deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.updateGallary = async (req, res) => {
    try {
        const id = req.params.id;    
        const updatedGallary = await Gallary.findByIdAndUpdate(id, req.body, { new: true });
        if(!updatedGallary) return res.status(404).json({ message: 'No Gallary Found to Update' });
        res.status(200).json({ message: 'Gallary Updated Successfully', updatedGallary });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};