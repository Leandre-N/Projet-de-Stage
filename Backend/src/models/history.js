const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const History = sequelize.define('history', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  taken_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM("taken", "missed"),
    allowNull: false,
  },
  reminder_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
});

module.exports = History;
