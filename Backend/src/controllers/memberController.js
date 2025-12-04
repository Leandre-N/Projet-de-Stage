const Member = require('../models/member');
const User = require('../models/user');


const createMember = async (req, res) => {
  try {
    const { firstname, lastname, birthdate, user_id, family_id } = req.body;

    if (!firstname || !lastname || !birthdate) {
      return res.status(400).json({ message: "Tous les champs sont obligatoires." });
    }

    if (user_id) {
      const user = await User.findByPk(user_id);
      if (!user) {
        return res.status(404).json({ message: "Utilisateur non trouvé." });
      }

      const existingMember = await Member.findOne({ where: { user_id } });
      if (existingMember) {
        return res.status(400).json({ message: "Ce user possède déjà un membre." });
      }
    }


    const newMember = await Member.create({
      firstname,
      lastname,
      birthdate,
      user_id: user_id || null,
      family_id: family_id || null,
    });

    res.status(201).json({
      message: "Membre créé avec succès",
      member: newMember
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


const getAllMembers = async (req, res) => {
  try {
    const members = await Member.findAll();
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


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


const updateMember = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) {
      return res.status(404).json({ message: "Membre non trouvé" });
    }

    const { firstname, lastname, birthdate } = req.body;

    await member.update({ firstname, lastname, birthdate });

    res.json({
      message: "Membre mis à jour avec succès",
      member
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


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
