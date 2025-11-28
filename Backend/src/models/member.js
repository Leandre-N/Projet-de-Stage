const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user');
const FamilyMember = require('./familyMember');
const Treatment = require('./treatment');

const Member = sequelize.define('member', {

  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },

  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  firstname: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  lastname: {
    type: DataTypes.STRING,
    allowNull: false,
  },

});

module.exports = Member;
