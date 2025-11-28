const express = require('express');
const router = express.Router();
const invitationController = require('../controllers/invitationController');

router.get('/', invitationController.getAllInvitations);
router.get('/:id', invitationController.getInvitationById);
router.post('/', invitationController.createInvitation);
router.put('/:id', invitationController.updateInvitation);
router.delete('/:id', invitationController.deleteInvitation);

module.exports = router;
