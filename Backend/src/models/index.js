const sequelize = require('../config/database');

const User = require('./user');
const Member = require('./member');
const Family = require('./family');
const FamilyMember = require('./familyMember');
const Treatment = require('./treatment');
const Reminder = require('./reminder');
const History = require('./history');
const Invitation = require('./invitation');

// Associations avec cascade

// Family ↔ FamilyMember
Family.hasMany(FamilyMember, { foreignKey: 'family_id', onDelete: 'CASCADE' });
FamilyMember.belongsTo(Family, { foreignKey: 'family_id', onDelete: 'CASCADE' });

// Member ↔ FamilyMember
Member.hasMany(FamilyMember, { foreignKey: 'member_id', onDelete: 'CASCADE' });
FamilyMember.belongsTo(Member, { foreignKey: 'member_id', onDelete: 'CASCADE' });

// Family ↔ Treatment
Family.hasMany(Treatment, { foreignKey: 'family_id', onDelete: 'CASCADE' });
Treatment.belongsTo(Family, { foreignKey: 'family_id', onDelete: 'CASCADE' });

// Member ↔ Treatment
Member.hasMany(Treatment, { foreignKey: 'member_id', onDelete: 'CASCADE' });
Treatment.belongsTo(Member, { foreignKey: 'member_id', onDelete: 'CASCADE' });

// Treatment ↔ Reminder
Treatment.hasMany(Reminder, { foreignKey: 'treatment_id', onDelete: 'CASCADE' });
Reminder.belongsTo(Treatment, { foreignKey: 'treatment_id', onDelete: 'CASCADE' });

// Reminder ↔ History
Reminder.hasOne(History, { foreignKey: 'reminder_id', onDelete: 'CASCADE' });
History.belongsTo(Reminder, { foreignKey: 'reminder_id', onDelete: 'CASCADE' });

// Family ↔ Invitation
Family.hasMany(Invitation, { foreignKey: 'family_id', onDelete: 'CASCADE' });
Invitation.belongsTo(Family, { foreignKey: 'family_id', onDelete: 'CASCADE' });

// User ↔ Invitation
User.hasMany(Invitation, { foreignKey: 'sender_id', as: 'sent_invitations', onDelete: 'CASCADE' });
Invitation.belongsTo(User, { foreignKey: 'sender_id', as: 'sender', onDelete: 'CASCADE' });

User.hasMany(Invitation, { foreignKey: 'receiver_id', as: 'received_invitations', onDelete: 'CASCADE' });
Invitation.belongsTo(User, { foreignKey: 'receiver_id', as: 'receiver', onDelete: 'CASCADE' });

module.exports = { sequelize, User, Member, Family, FamilyMember, Treatment, Reminder, History, Invitation };
