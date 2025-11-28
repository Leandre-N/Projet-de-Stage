const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Member = require('./member');
const Family = require('./family');
const Reminder = require('./reminder');

const Treatment = sequelize.define('treatment', {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  family_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  member_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  type: {
    type: DataTypes.STRING,
    allowNull: false,
  },

});


module.exports = Treatment;
