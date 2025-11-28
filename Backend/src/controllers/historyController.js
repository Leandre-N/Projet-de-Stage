const History = require('../models/history');
const Reminder = require('../models/reminder');

const createHistory = async (req, res) => {
  try {
    const { reminder_id, taken_at, status } = req.body;
    await history.update({ taken_at, status });
    
    if (!reminder_id || !taken_at || !status) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    }

    const reminder = await Reminder.findByPk(reminder_id);
    if (!reminder) {
      return res.status(404).json({ message: "Rappel non trouvé" });
    }

    const newHistory = await History.create({ 
      reminder_id, 
      taken_at, 
      status: status || 'pending' });

    res.status(201).json({
      message: "Historique ajouté avec succès",
      history: newHistory
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllHistories = async (req, res) => {
  try {
    const histories = await History.findAll();
    res.json(histories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getHistoryById = async (req, res) => {
  try {
    const history = await History.findByPk(req.params.id);
    if (!history) {
      return res.status(404).json({ message: 'Historique non trouvé' });
    }
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateHistory = async (req, res) => {
  try {
    const history = await History.findByPk(req.params.id);
    if (!history) {
      return res.status(404).json({ message: 'Historique non trouvé' });
    }

    await history.update(req.body);
    res.json({
      message: "Historique mis à jour avec succès",
      history
});

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteHistory = async (req, res) => {
  try {
    const history = await History.findByPk(req.params.id);
    if (!history) {
      return res.status(404).json({ message: 'Historique non trouvé' });
    }

    await history.destroy();
    res.json({ message: 'Historique supprimé' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllHistories,
  getHistoryById,
  createHistory,
  updateHistory,
  deleteHistory
};
