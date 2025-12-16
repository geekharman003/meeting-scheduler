const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const TimeSlots = sequelize.define("timeslots", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  time: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  availableSlots: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
});

module.exports = TimeSlots;
