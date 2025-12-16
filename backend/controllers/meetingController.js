const TimeSlots = require("../models/timeSlots");

const getAvailableTimeSlots = async (req, res) => {
  try {
    const timeSlots = await TimeSlots.findAll({ raw: true });
    if (!timeSlots) {
      res.status(404).send("no slots available");
    }

    res.status(200).json(timeSlots);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = { getAvailableTimeSlots };
