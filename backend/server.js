const express = require("express");
const app = express();
const cors = require("cors");
const meetingRoutes = require("./routes/meetingRoutes");
const db = require("./utils/db-connection");
const TimeSlots = require("./models/timeSlots");
const PORT = 3000;

app.use(cors());
app.use("/meetings", meetingRoutes);

db.sync()
  .then(() => {
    app.listen(PORT, () => {
      console.log("server is running");
    });
  })
  .catch((error) => {
    console.log(error.message);
  });
