document.addEventListener("DOMContentLoaded", () => {
  axios
    .get("http://localhost:3000/meetings/timeslots")
    .then((response) => {
      const timeSlots = response.data;
      timeSlots.forEach((timeSlot) => {
        const time = timeSlot.time;
        const availableSlots = timeSlot.availableSlots;
        loadTimeSlots(time, availableSlots);
      });
    })
    .catch((error) => {
      console.log(error.message);
    });
});

const loadTimeSlots = (time, availableSlots) => {
  const timeSlotsContainer = document.getElementById(
    "available-time-slots-container"
  );
  const div = document.createElement("div");
  div.className = "time-slot";

  div.innerHTML = `<p class="time">${time} PM</p>
            <p class="no-of-available-slots">
              <span class="available-slots">${availableSlots}</span> Available
            </p>`;

  timeSlotsContainer.appendChild(div);
};
