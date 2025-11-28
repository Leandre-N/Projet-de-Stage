const Member = require('../models/member');

// Créer un membre
const createMember = async (req, res) => {
  try {
    const { firstname, lastname, birthdate, user_id } = req.body;

    if (!firstname || !lastname) {
      return res.status(400).json({ message: "firstname et lastname sont obligatoires." });
    }

    const newMember = await Member.create({
      firstname,
      lastname,
      birthdate: birthdate || null,
      user_id: user_id || null
    });

    res.status(201).json({
      message: "Membre créé avec succès",
      member: newMember
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer tous les membres
const getAllMembers = async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Récupérer un membre par ID
const getMemberById = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Membre non trouvé" });
    }
    res.json(member);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Mettre à jour un membre
const updateMember = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Membre non trouvé" });
    }

    const { firstname, lastname, birthdate, user_id } = req.body;

    await member.update({ firstname, lastname, birthdate, user_id });

    res.json({
      message: "Membre mis à jour avec succès",
      member
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Supprimer un membre
const deleteMember = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Membre non trouvé" });
    }

    await member.destroy();
    res.json({ message: "Membre supprimé avec succès" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createMember,
  getAllMembers,
  getMemberById,
  updateMember,
  deleteMember
};
