const Treatment = require('../models/treatment');

const createTreatment = async (req, res) => {
  try {
    const { family_id, member_id, name, dosage, frequency, duration, start_date } = req.body;

    if (!family_id || !member_id || !name || !dosage || !frequency || !duration || !start_date) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    }

    const newTreatment = await Treatment.create({
      family_id,
      member_id,
      name,
      dosage,
      frequency,
      duration,
      start_date
    });

    res.status(201).json({
      message: "Traitement ajouté avec succès",
      treatment: newTreatment
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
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
            return res.status(404).json({ message: 'Traitement non trouvé' });
        }

        await treatment.update(req.body);
        res.json(treatment);

    } catch (error) {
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
