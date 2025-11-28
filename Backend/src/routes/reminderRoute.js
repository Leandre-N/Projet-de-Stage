const express = require("express");
const router = express.Router();

const Reminder = require("../controllers/reminderController");

router.post("/", Reminder.createReminder);
router.get("/", Reminder.getAllReminders);
router.get("/:id", Reminder.getReminderById);
router.put("/:id", Reminder.updateReminder);
router.delete("/:id", Reminder.deleteReminder);

module.exports = router;
