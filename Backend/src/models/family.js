const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user');
const FamilyMember = require('./familyMember');
const Treatment = require('./treatment');
const Invitation = require('./invitation');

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
    allowNull: false,
  },

});


module.exports = Family;
