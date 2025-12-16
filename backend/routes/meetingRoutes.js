const express = require("express");
const meetingController = require("../controllers/meetingController");
const router = express.Router();

router.get("/timeslots", meetingController.getAvailableTimeSlots);

module.exports = router;
