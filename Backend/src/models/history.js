const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Reminder = require('./reminder');

const History = sequelize.define('history', {
  
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  reminder_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("done", "missed", "pending"),
    defaultValue: "pending",
  },

});


module.exports = History;
