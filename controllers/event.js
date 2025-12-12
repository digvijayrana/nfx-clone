const Event = require('../models/EventModel');

exports.createEvent = async (req, res) => {
    try {
        const { title, description, shortDescription, date, location } = req.body;    
        const newEvent = new Event({ title, description, shortDescription, date, location });
        await newEvent.save();
        res.status(201).json({ message: 'Event created Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};
    

exports.getEvent = async (req, res) => {
    try {
        const events = await Event.find();
        if(!events.length) return res.status(404).json({ message: 'No Events Found' });
        res.status(200).json({ message: 'Events Found Successfully', events });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const id = req.params.id;
        const events = await Event.findByIdAndDelete(id);
        if(!events) return res.status(404).json({ message: 'No Events Found' });
        res.status(200).json({ message: 'Event deleted Successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const id = req.params.id;    
        const updatedEvent = await Event.findByIdAndUpdate(id, req.body, { new: true });
        if(!updatedEvent) return res.status(404).json({ message: 'No Event Found to Update' });
        res.status(200).json({ message: 'Event Updated Successfully', updatedEvent });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};