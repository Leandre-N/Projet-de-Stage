const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Treatment = require('./treatment');
const History = require('./history');

const Reminder = sequelize.define('reminder', {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  treatment_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },

});


module.exports = Reminder;
