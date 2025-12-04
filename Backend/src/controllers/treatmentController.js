const Treatment = require('../models/treatment');
const Family = require('../models/family');
const Member = require('../models/member');
const Reminder = require('../models/reminder');

const createTreatment = async (req, res) => {
  try {
    const { 
      family_id, 
      member_id, 
      name, 
      dosage, 
      frequency_type,   
      frequency_value,  
      duration,
      times,
      start_date
    } = req.body;

    if (!family_id || !member_id || !name || !dosage || !frequency_type || !frequency_value || !duration || !times || !start_date) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    }

    const family = await Family.findByPk(family_id);
    if (!family) {
      return res.status(404).json({ message: "Famille introuvable." });
    }

    const member = await Member.findByPk(member_id);
    if (!member) {
      return res.status(404).json({ message: "Membre introuvable." });
    }

    if (member.family_id !== family_id) {
      return res.status(400).json({ message: "Ce membre n'appartient pas à cette famille." });
    }

    const newTreatment = await Treatment.create({
      family_id,
      member_id,
      name,
      dosage,
      frequency_type,
      frequency_value,
      times,
      duration,
      start_date
    });

    const reminders = [];
    let currentDate = new Date(start_date);

    for (let step = 0; step < duration; step++) {
      const formattedDate = currentDate.toISOString().split("T")[0];

      times.forEach(time => {
        reminders.push({
          treatment_id: newTreatment.id,
          member_id,
          treatment_name: name,
          dosage,
          date: formattedDate,
          time,
          status: "pending"
        });
      });
      if (frequency_type === "daily") {
        currentDate.setDate(currentDate.getDate() + 1 * frequency_value);
      } else if (frequency_type === "weekly") {
        currentDate.setDate(currentDate.getDate() + 7 * frequency_value);
      } else if (frequency_type === "monthly") {
        currentDate.setMonth(currentDate.getMonth() + frequency_value);
      } else {
        return res.status(400).json({ message: "Fréquence invalide." });
      }
    }

    await Reminder.bulkCreate(reminders);

    return res.status(201).json({
      message: "Traitement et rappels générés avec succès",
      treatment: newTreatment,
      reminders
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: error.message });
  }
};



const getAllTreatments = async (req, res) => {
  try {
    const treatments = await Treatment.findAll();
    res.json(treatments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getTreatmentById = async (req, res) => {
  try {
    const treatment = await Treatment.findByPk(req.params.id);
    if (!treatment) {
      return res.status(404).json({ message: 'Traitement non trouvé' });
    }
    res.json(treatment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.findByPk(req.params.id);
    if (!treatment) {
      return res.status(404).json({ message: "Traitement non trouvé" });
    }

    await treatment.update(req.body);

    await Reminder.destroy({
      where: { treatment_id: treatment.id }
    });

    const reminders = [];
    let currentDate = new Date(treatment.start_date);

    for (let step = 0; step < treatment.duration; step++) {
      const formattedDate = currentDate.toISOString().split("T")[0];

      treatment.times.forEach(time => {
        reminders.push({
          treatment_id: treatment.id,
          member_id: treatment.member_id,
          treatment_name: treatment.name,
          dosage: treatment.dosage,
          date: formattedDate,
          time,
          status: "pending"
        });
      });

      if (treatment.frequency_type === "daily") {
        currentDate.setDate(currentDate.getDate() + 1 * treatment.frequency_value);
      } else if (treatment.frequency_type === "weekly") {
        currentDate.setDate(currentDate.getDate() + 7 * treatment.frequency_value);
      } else if (treatment.frequency_type === "monthly") {
        currentDate.setMonth(currentDate.getMonth() + treatment.frequency_value);
      }
    }

    await Reminder.bulkCreate(reminders);

    return res.json({
      message: "Traitement et rappels mis à jour avec succès",
      treatment,
      reminders
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};


const deleteTreatment = async (req, res) => {
  try {
    const treatment = await Treatment.findByPk(req.params.id);
    if (!treatment) {
      return res.status(404).json({ message: 'Traitement non trouvé' });
    }

    await treatment.destroy();
    res.json({ message: 'Traitement supprimé' });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllTreatments,
  getTreatmentById,
  createTreatment,
  updateTreatment,
  deleteTreatment
};
