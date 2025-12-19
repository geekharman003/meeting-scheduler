const User = require("./user");
const TimeSlots = require("./timeSlots");
const Booking = require("./booking");

User.belongsToMany(TimeSlots, { through: Booking });
TimeSlots.belongsToMany(User, { through: Booking });

module.exports = { User, TimeSlots, Booking };
