const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Family = sequelize.define('family', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = Family;
