const Family = require('../models/family');

const createFamily = async (req, res) => {
  try {
    const { name, create_by } = req.body;
    console.log(name)
    console.log(create_by);
    

    if (!name || !create_by) {
      return res.status(400).json({ message: "tous les champ sont obligatoires." });
    }

    const newFamily = await Family.create({ name, create_by });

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

        const { name, owner_id } = req.body;

        await family.update({ name, create_by });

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
