
// Initial Events
let events = JSON.parse(localStorage.getItem("events")) || [
    {
        id: 1,
        name: "Code Hackathon",
        category: "Technical",
        date: "2027-01-15",
        venue: "Computer Lab",
        description: "Participate in an exciting coding competition."
    },
    {
        id: 2,
        name: "Cultural Fest",
        category: "Cultural",
        date: "2027-01-20",
        venue: "College Auditorium",
        description: "Enjoy dance, music and cultural performances."
    },
    {
        id: 3,
        name: "Cricket Tournament",
        category: "Sports",
        date: "2027-01-25",
        venue: "College Ground",
        description: "Show your sports skills and teamwork."
    },
    {
        id: 4,
        name: "Web Development Workshop",
        category: "Workshop",
        date: "2027-02-05",
        venue: "Seminar Hall",
        description: "Learn HTML, CSS and JavaScript."
    }
];

// Student Registrations
let registrations = JSON.parse(
    localStorage.getItem("registrations")
) || [];

// Save Events
function saveEvents() {
    localStorage.setItem("events", JSON.stringify(events));
}

// Save Registrations
function saveRegistrations() {
    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );
}

// Prevent HTML injection in displayed text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// Display Events
function displayEvents() {
    const eventList = document.getElementById("eventList");

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter").value;

    const filteredEvents = events.filter(event => {
        return event.name.toLowerCase().includes(search) &&
            (category === "All" || event.category === category);
    });

    eventList.innerHTML = "";

    if (filteredEvents.length === 0) {
        eventList.innerHTML =
            '<p class="empty-message">No events found.</p>';
        return;
    }

    filteredEvents.forEach(event => {
        eventList.innerHTML += `
            <div class="event-card">
                <h3>${escapeHTML(event.name)}</h3>
                <p><b>Category:</b> ${escapeHTML(event.category)}</p>
                <p><b>Date:</b> ${escapeHTML(event.date)}</p>
                <p><b>Venue:</b> ${escapeHTML(event.venue)}</p>
                <p>${escapeHTML(event.description)}</p>
                <button class="btn" onclick="selectEvent(${event.id})">
                    Register
                </button>
            </div>
        `;
    });
}

// Fill Event Dropdown
function updateEventDropdown() {
    const dropdown = document.getElementById("selectedEvent");

    dropdown.innerHTML = '<option value="">Select an event</option>';

    events.forEach(event => {
        dropdown.innerHTML += `
            <option value="${event.id}">
                ${escapeHTML(event.name)}
            </option>
        `;
    });
}

// Select Event for Registration
function selectEvent(id) {
    document.getElementById("selectedEvent").value = id;
    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}

// Student Registration
document.getElementById("registrationForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const usn = document.getElementById("studentUSN").value.trim();
    const eventId = Number(
        document.getElementById("selectedEvent").value
    );

    const event = events.find(item => item.id === eventId);

    if (!event) {
        alert("Please select a valid event.");
        return;
    }

    const alreadyRegistered = registrations.some(item =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.eventId === eventId
    );

    if (alreadyRegistered) {
        alert("You have already registered for this event.");
        return;
    }

    const registration = {
        id: Date.now(),
        name: name,
        email: email,
        usn: usn,
        eventId: eventId,
        eventName: event.name
    };

    registrations.push(registration);

    saveRegistrations();

    document.getElementById("registrationMessage").textContent =
        "Registration successful! Welcome to " + event.name;

    document.getElementById("registrationForm").reset();

    displayBookings();
});

// Display Student Registrations
function displayBookings() {
    const bookingList = document.getElementById("bookingList");

    bookingList.innerHTML = "";

    if (registrations.length === 0) {
        bookingList.innerHTML =
            '<p class="empty-message">No registrations yet.</p>';
        return;
    }

    registrations.forEach(booking => {
        bookingList.innerHTML += `
            <div class="booking-card">
                <h3>${escapeHTML(booking.eventName)}</h3>
                <p><b>Student:</b> ${escapeHTML(booking.name)}</p>
                <p><b>Email:</b> ${escapeHTML(booking.email)}</p>
                <p><b>USN:</b> ${escapeHTML(booking.usn)}</p>
                <button class="delete-btn"
                    onclick="cancelRegistration(${booking.id})">
                    Cancel Registration
                </button>
            </div>
        `;
    });
}

// Cancel Registration
function cancelRegistration(id) {
    if (confirm("Are you sure you want to cancel?")) {
        registrations = registrations.filter(
            booking => booking.id !== id
        );

        saveRegistrations();
        displayBookings();
    }
}

// Add New Event
document.getElementById("eventForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const newEvent = {
        id: Date.now(),
        name: document.getElementById("eventName").value.trim(),
        category: document.getElementById("eventCategory").value,
        date: document.getElementById("eventDate").value,
        venue: document.getElementById("eventVenue").value.trim(),
        description: document.getElementById("eventDescription").value.trim()
    };

    events.push(newEvent);

    saveEvents();

    displayEvents();
    displayAdminEvents();
    updateEventDropdown();

    document.getElementById("eventForm").reset();

    alert("New event added successfully!");
});

// Admin Dashboard
function displayAdminEvents() {
    const adminList = document.getElementById("adminEventList");

    adminList.innerHTML = "";

    if (events.length === 0) {
        adminList.innerHTML =
            '<p class="empty-message">No events available.</p>';
        return;
    }

    events.forEach(event => {
        adminList.innerHTML += `
            <div class="admin-card">
                <h3>${escapeHTML(event.name)}</h3>
                <p>Category: ${escapeHTML(event.category)}</p>
                <p>Date: ${escapeHTML(event.date)}</p>
                <p>Venue: ${escapeHTML(event.venue)}</p>
                <button class="delete-btn"
                    onclick="deleteEvent(${event.id})">
                    Delete Event
                </button>
            </div>
        `;
    });
}

// Delete Event
function deleteEvent(id) {
    if (confirm("Are you sure you want to delete this event?")) {

        events = events.filter(event => event.id !== id);

        registrations = registrations.filter(
            booking => booking.eventId !== id
        );

        saveEvents();
        saveRegistrations();

        displayEvents();
        displayAdminEvents();
        displayBookings();
        updateEventDropdown();
    }
}

// Search Events
document.getElementById("searchInput")
.addEventListener("input", displayEvents);

// Filter Events
document.getElementById("categoryFilter")
.addEventListener("change", displayEvents);

// Load All Data When Website Opens
function initializeWebsite() {
    saveEvents();
    displayEvents();
    displayBookings();
    displayAdminEvents();
    updateEventDropdown();
}

initializeWebsite();
