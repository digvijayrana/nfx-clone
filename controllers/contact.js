const Connect = require('../models/ContactModel');

exports.createContact = async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;    
        const newContact = new Connect({ name, email, phone, subject, message });
        await newContact.save();
        res.status(201).json({ message: 'Thank You! We will connect you ASAP' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};


exports.getContact = async (req, res) => {
    try {
        const contacts = await Connect.find();
        if(!contacts.length) return res.status(404).json({ message: 'No Contacts Found' });
        res.status(200).json({ message: 'Contacts Found Successfully', contacts });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.deleteContact = async (req, res) => {
    try {
        const id = req.params.id;
        const contacts = await Connect.findByIdAndDelete(id);
        if(!contacts) return res.status(404).json({ message: 'No Contacts Found' });
        res.status(200).json({ message: 'Contact deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};