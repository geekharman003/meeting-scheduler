const BASE_URL = "http://localhost:3000/meetings";
let timeSlotIdToBook = null;
let availableSlots = null;
let clickedTimeSlot = null;

document.addEventListener("DOMContentLoaded", () => {
  getAllTimeSlots();
  loadAllMeetings();
});

const getAllTimeSlots = () => {
  const timeSlotsContainer = document.getElementById(
    "available-time-slots-container"
  );

  timeSlotsContainer.innerHTML = "";
  axios
    .get(`${BASE_URL}/timeslots`)
    .then((response) => {
      const timeSlots = response.data;
      timeSlots.forEach((timeSlot) => {
        const { id, time, availableSlots } = timeSlot;
        loadTimeSlots(id, time, availableSlots);
      });
    })
    .catch((error) => {
      console.log(error.message);
    });
};

const loadTimeSlots = (id, time, availableSlots) => {
  const timeSlotsContainer = document.getElementById(
    "available-time-slots-container"
  );
  const div = document.createElement("div");
  div.className = "time-slot";

  div.addEventListener("click", (event) => {
    handleClickOnTimeSlot(event,id);
  });

  const time12 = convert24HourTo12Hour(time);

  div.innerHTML = `<p class="time">${time12}</p>
            <p class="no-of-available-slots">
            <span class="available-slots">${availableSlots}</span> Available
            </p>`;

  timeSlotsContainer.appendChild(div);
};

const loadAllMeetings = () => {
  axios
    .get(`${BASE_URL}`)
    .then((response) => {
      const meetings = response.data;
      meetings.forEach((meeting) => {
        const name = meeting.name;
        const time = meeting["timeslots.time"];
        const bookingId = meeting["timeslots.bookings.id"];

        addMeeting(name, time, bookingId);
      });
    })
    .catch((error) => {
      if (error.response.status === 404) {
        console.log("no bookings found");
      } else {
        console.log(error.message);
      }
    });
};

const convert24HourTo12Hour = (time24) => {
  const [hours, minutes, seconds] = time24.split(":");
  const dateObj = new Date(2025, 11, 17, hours, minutes, seconds);
  const time12 = dateObj.toLocaleString("en-US", {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  });

  return time12;
};

const handleClickOnTimeSlot = (event,id) => {
  if(clickedTimeSlot){
    clickedTimeSlot.style.backgroundColor = "white";
    clickedTimeSlot.style.color = "black";
    clickedTimeSlot = event.target.closest(".time-slot");
    clickedTimeSlot.style.backgroundColor = "black";
    clickedTimeSlot.style.color = "white";  
  }
  else{
    clickedTimeSlot = event.target.closest(".time-slot");
    clickedTimeSlot.style.backgroundColor = "black";
    clickedTimeSlot.style.color = "white";  
  }
  axios
    .get(`${BASE_URL}/timeslots/${id}`)
    .then((response) => {
      availableSlots = response.data.availableSlots;
      if (availableSlots > 0) {
        timeSlotIdToBook = id;
        const form = document.getElementById("booking-form");
        form.style.display = "block";
      }
    })
    .catch((error) => {
      console.log(error.message);
    });
};

const handleFormSubmit = (event) => {
  event.preventDefault();
  const name = event.target.name.value;
  const email = event.target.email.value;
  if (timeSlotIdToBook) {
    axios
      .post(`${BASE_URL}/addmeeting`, {
        name,
        email,
        timeSlotIdToBook,
      })
      .then((response) => {
        const { name, time, bookingId } = response.data;
        addMeeting(name, time, bookingId);
        decreaseAvailCount();
      })
      .catch((error) => {
        console.log(error.message);
      });
  }
};

const addMeeting = (name, time, bookingId) => {
  const scheduledMeetingContainer = document.getElementById(
    "scheduled-meetings-container"
  );

  const time12 = convert24HourTo12Hour(time);

  const div = document.createElement("div");
  const cancelBtn = document.createElement("button");

  div.className = "scheduled-meetings-details";
  cancelBtn.textContent = "Cancel Meeting";
  cancelBtn.className = "cancel-meeting-btn";
  cancelBtn.addEventListener("click", () => {
    cancelBooking(bookingId, div);
  });

  div.innerHTML = `<p>Hi <span class="meeting-scheduler-name">${name}</span></p>
                    <p>you can join the meeting at
                    <span class="scheduled-time">${time12}</span>
                  </p><br/>`;
  div.appendChild(cancelBtn);
  scheduledMeetingContainer.appendChild(div);
};

const decreaseAvailCount = () => {
  axios
    .put(`${BASE_URL}/timeslots/${timeSlotIdToBook}`, {
      newAvailSlots: availableSlots - 1,
    })
    .then((response) => {
      console.log(response.data);
      timeSlotIdToBook = null;
      availableSlots = null;
      getAllTimeSlots();
    })
    .catch((error) => {
      console.log(error.message);
    });
};

const cancelBooking = (bookingId, div) => {
  axios
    .delete(`${BASE_URL}/deletemeeting/${bookingId}`)
    .then((res) => {
      console.log(res.data);
      div.remove();
      getAllTimeSlots();
    })
    .catch((error) => {
      console.log(error.message);
    });
};
