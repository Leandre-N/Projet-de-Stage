const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Reminder = sequelize.define('reminder', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING, 
    allowNull: false },
  dosage: { 
    type: DataTypes.STRING, 
    allowNull: false },
  date: { 
    type: DataTypes.DATEONLY, 
    allowNull: false
  },
  time: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("pending", "done", "missed"),
    allowNull: false,
  },
  treatment_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  member_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
});

module.exports = Reminder;
