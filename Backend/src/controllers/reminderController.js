const Reminder = require('../models/reminder');
const Treatment = require('../models/treatment');

const createReminder = async (req, res) => {
  try {
    const { treatment_id, time, status } = req.body;

    if (!treatment_id || !time) {
      return res.status(400).json({ message: "tous les champs sont obligatoires." });
    }

    const treatment = await Treatment.findByPk(treatment_id);
    if (!treatment) {
      return res.status(404).json({ message: "Traitement non trouvé." });
    }

    const newReminder = await Reminder.create({
      treatment_id,
      time,
      status: status || 'pending'
    });

    res.status(201).json({
      message: "Rappel créé avec succès",
      reminder: newReminder
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllReminders = async (req, res) => {
  try {
    const reminders = await Reminder.findAll();
    res.json(reminders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getReminderById = async (req, res) => {
  try {
    const reminder = await Reminder.findByPk(req.params.id);
    if (!reminder) {
      return res.status(404).json({ message: "Rappel non trouvé." });
    }
    res.json(reminder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findByPk(req.params.id);
    if (!reminder) {
      return res.status(404).json({ message: "Rappel non trouvé." });
    }

    const fields = ["time", "status"];
    await reminder.update(req.body, { fields });

    res.json({
      message: "Rappel mis à jour avec succès",
      reminder
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findByPk(req.params.id);
    if (!reminder) {
      return res.status(404).json({ message: "Rappel non trouvé." });
    }

    await reminder.destroy();
    res.json({ message: "Rappel supprimé." });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllReminders,
  getReminderById,
  createReminder,
  updateReminder,
  deleteReminder
};
