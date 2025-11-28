const Invitation = require('../models/invitation');
const Family = require('../models/family');



const createInvitation = async (req, res) => {
  try {
    const { family_id, email, expires_at } = req.body;

    if (!family_id || !email) {
      return res.status(400).json({ message: "tous les champ sont obligatoires." });
    }

    
    const family = await Family.findByPk(family_id);
    if (!family) {
      return res.status(404).json({ message: "Famille non trouvée." });
    }

    const newInvitation = await Invitation.create({
      family_id,
      email,
      token,
      status: 'PENDING',
      expires_at: expires_at || null
    });

    res.status(201).json({
      message: "Invitation créée avec succès",
      invitation: newInvitation
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllInvitations = async (req, res) => {
  try {
    const invitations = await Invitation.findAll();
    res.json(invitations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getInvitationById = async (req, res) => {
  try {
    const invitation = await Invitation.findByPk(req.params.id);
    if (!invitation) {
      return res.status(404).json({ message: "Invitation non trouvée." });
    }
    res.json(invitation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateInvitation = async (req, res) => {
  try {
    const invitation = await Invitation.findByPk(req.params.id);
    if (!invitation) {
      return res.status(404).json({ message: "Invitation non trouvée." });
    }

    const { status, expires_at } = req.body;

    await invitation.update({ status, expires_at });

    res.json({
      message: "Invitation mise à jour avec succès",
      invitation
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteInvitation = async (req, res) => {
  try {
    const invitation = await Invitation.findByPk(req.params.id);
    if (!invitation) {
      return res.status(404).json({ message: "Invitation non trouvée." });
    }

    await invitation.destroy();
    res.json({ message: "Invitation supprimée avec succès" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createInvitation,
  getAllInvitations,
  getInvitationById,
  updateInvitation,
  deleteInvitation
};
