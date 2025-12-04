const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Member = sequelize.define('member', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  firstname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  birthdate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },
  family_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
  }
});

module.exports = Member;
