const express = require("express");
const meetingController = require("../controllers/meetingController");
const router = express.Router();

router.get("/", meetingController.loadAllMeetings);
router.get("/timeslots", meetingController.getAvailableTimeSlots);
router.get("/timeslots/:id", meetingController.getTimeSlotForId);
router.post("/addmeeting", meetingController.addMeeting);
router.put("/timeslots/:id", meetingController.decreaseAvailCount);
module.exports = router;
router.delete("/deletemeeting/:id", meetingController.deleteMeeting);
