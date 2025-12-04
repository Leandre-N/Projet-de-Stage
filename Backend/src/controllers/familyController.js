const Family = require('../models/family');
const User = require('../models/user'); 


const createFamily = async (req, res) => {
  try {
    const { name, created_by } = req.body;

    if (!name || !created_by) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    }


    const user = await User.findByPk(created_by);
    if (!user) {
      return res.status(404).json({ message: "Utilisateur créateur introuvable." });
    }

    const newFamily = await Family.create({ name, created_by });

    res.status(201).json({
      message: "Famille créée avec succès",
      family: newFamily
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getAllFamilies = async (req, res) => {
  try {
    const families = await Family.findAll();
    res.json(families);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getFamilyById = async (req, res) => {
  try {
    const family = await Family.findByPk(req.params.id);

    if (!family) {
      return res.status(404).json({ message: "Famille non trouvée." });
    }

    res.json(family);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateFamily = async (req, res) => {
  try {
    const family = await Family.findByPk(req.params.id);

    if (!family) {
      return res.status(404).json({ message: "Famille non trouvée." });
    }

    const { name } = req.body;
    await family.update({ name });

    res.json({
      message: "Famille mise à jour avec succès",
      family
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const deleteFamily = async (req, res) => {
  try {
    const family = await Family.findByPk(req.params.id);

    if (!family) {
      return res.status(404).json({ message: "Famille non trouvée." });
    }

    await family.destroy();

    res.json({ message: "Famille supprimée avec succès" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createFamily,
  getAllFamilies,
  getFamilyById,
  updateFamily,
  deleteFamily
};
