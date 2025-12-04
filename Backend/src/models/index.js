const sequelize = require('../config/database');

const User = require('./user');
const Member = require('./member');
const Family = require('./family');
const Treatment = require('./treatment');
const Reminder = require('./reminder');
const History = require('./history');
const Invitation = require('./invitation');
const FamilyMember = require('./familyMember');


User.hasMany(Family, { foreignKey: 'created_by', as: 'families' });

Family.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

Family.hasMany(Member, { foreignKey: 'family_id', as: 'members' });


Member.belongsTo(Family, { foreignKey: 'family_id', as: 'family' });


User.hasOne(Member, { foreignKey: 'user_id', as: 'memberProfile' });

Member.belongsTo(User, { foreignKey: 'user_id', as: 'account' });

Family.hasMany(Treatment, { foreignKey: 'family_id', as: 'treatments' });

Treatment.belongsTo(Family, { foreignKey: 'family_id', as: 'family' });


Member.hasMany(Treatment, { foreignKey: 'member_id', as: 'treatments' });

Treatment.belongsTo(Member, { foreignKey: 'member_id', as: 'member' });


Treatment.hasMany(Reminder, { foreignKey: 'treatment_id', as: 'reminders' });


Reminder.belongsTo(Treatment, { foreignKey: 'treatment_id', as: 'treatment' });

Reminder.hasOne(History, { foreignKey: 'reminder_id', as: 'history' });


History.belongsTo(Reminder, { foreignKey: 'reminder_id', as: 'reminder' });

Family.hasMany(Invitation, { foreignKey: 'family_id', as: 'invitations' });


Invitation.belongsTo(Family, { foreignKey: 'family_id', as: 'family' });

Family.hasMany(FamilyMember, { foreignKey: 'family_id', as: 'familyMembers' });
FamilyMember.belongsTo(Family, { foreignKey: 'family_id', as: 'family' })

Member.hasMany(FamilyMember, { foreignKey: 'member_id', as: 'familyMemberships' });
FamilyMember.belongsTo(Member, { foreignKey: 'member_id', as: 'member' });

module.exports = {
  User,
  Family,
  Member,
  Treatment,
  Reminder,
  History,
  Invitation
};