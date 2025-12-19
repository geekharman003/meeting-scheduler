const User = require("../models/user");
const TimeSlots = require("../models/timeSlots");
const Booking = require("../models/booking");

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

const getTimeSlotForId = async (req, res) => {
  try {
    const { id } = req.params;
    const timeSlot = await TimeSlots.findByPk(id, { raw: true });

    res.status(200).json(timeSlot);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const addMeeting = async (req, res) => {
  try {
    const { name, email, timeSlotIdToBook } = req.body;
    if (!name || !email || !timeSlotIdToBook) {
      res.status(400).send("name and email are required");
    }

    const user = await User.create({
      name,
      email,
    });

    const timeSlot = await TimeSlots.findByPk(timeSlotIdToBook);

    const booking = await Booking.create({
      userId: user.id,
      timeslotId: timeSlot.id,
    });

    res.status(201).json({
      bookingId: booking.toJSON().id,
      name: user.name,
      time: timeSlot.time,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const deleteMeeting = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByPk(id, { raw: true });
    const bookingId = booking.id;
    const userId = booking.userId;
    const timeslotId = booking.timeslotId;

    const timeSlot = await TimeSlots.findByPk(timeslotId, { raw: true });
    const newAvailSlotValue = timeSlot.availableSlots + 1;
    await TimeSlots.update(
      { availableSlots: newAvailSlotValue },
      {
        where: {
          id: timeslotId,
        },
      }
    );

    await User.destroy({
      where: {
        id: userId,
      },
    });

    await Booking.destroy({
      where: {
        id: bookingId,
      },
    });

    res.status(200).send("booking cancelled successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const decreaseAvailCount = async (req, res) => {
  try {
    const { id } = req.params;
    const { newAvailSlots } = req.body;
    await TimeSlots.update(
      {
        availableSlots: newAvailSlots,
      },
      {
        where: {
          id,
        },
      }
    );

    res.status(200).send("available slots count decreased successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
};

const loadAllMeetings = async (req, res) => {
  try {
    const bookings = await User.findAll({
      include: [TimeSlots],
      raw: true,
    });

    if (bookings.length === 0) {
      return res.status(404).send("no booking found");
    }

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports = {
  getAvailableTimeSlots,
  getTimeSlotForId,
  addMeeting,
  decreaseAvailCount,
  loadAllMeetings,
  deleteMeeting,
};
