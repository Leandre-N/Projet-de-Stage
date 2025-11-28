const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user');
const Family = require('./family');

const Invitation = sequelize.define('invitation', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  family_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  sender_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  receiver_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  token: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("pending", "accepted", "declined"),
    defaultValue: "pending",
  },

  expires_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});


module.exports = Invitation;
