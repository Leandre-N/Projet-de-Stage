const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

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

  dosage: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  frequency_type: {
    type: DataTypes.ENUM("daily", "weekly", "monthly"),
    allowNull: false,
  },

  frequency_value: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1 }
  },

  times: {
    type: DataTypes.JSON,
    allowNull: false,
  },

  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1 }
  },

  start_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  }
});

module.exports = Treatment;
