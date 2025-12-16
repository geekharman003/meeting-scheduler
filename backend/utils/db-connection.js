const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("meetingbooking", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("database connected successfully");
  } catch (error) {
    console.log(error.message);
  }
})();

module.exports = sequelize;
