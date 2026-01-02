document.addEventListener("DOMContentLoaded", () => {
    const doctorSelect = document.getElementById('doctor');
    const doctorListDiv = document.getElementById('doctor-list');
    const appointmentForm = document.getElementById('appointment-form');
    const historyListDiv = document.getElementById('history-list');
    const timeSelect = document.getElementById('time');

    // Updated doctor data with 6 available time slots for each doctor
    const doctors = [
        { id: 1, name: 'Dr. Ali Khan', specialization: 'Cardiologist', availableTimes: ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '4:00 PM'] },
        { id: 2, name: 'Dr. Ayesha Begum', specialization: 'Dermatologist', availableTimes: ['9:30 AM', '10:30 AM', '11:30 AM', '12:30 PM', '3:00 PM', '4:30 PM'] },
        { id: 3, name: 'Dr. Omar Farooq', specialization: 'Neurologist', availableTimes: ['8:30 AM', '9:30 AM', '11:00 AM', '12:30 PM', '2:00 PM', '4:00 PM'] },
        { id: 4, name: 'Dr. Fatima Zahra', specialization: 'Pediatrician', availableTimes: ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:30 PM', '3:30 PM'] },
        { id: 5, name: 'Dr. Imran Malik', specialization: 'Orthopedic', availableTimes: ['9:00 AM', '10:00 AM', '12:00 PM', '1:00 PM', '2:30 PM', '4:00 PM'] },
        { id: 6, name: 'Dr. Maryam Siddiqui', specialization: 'Gynecologist', availableTimes: ['8:00 AM', '10:00 AM', '11:00 AM', '1:30 PM', '3:00 PM', '5:00 PM'] }
    ];

    // Save doctors data to localStorage
    localStorage.setItem('doctors', JSON.stringify(doctors));

    // Load doctors from localStorage and populate the dropdown and list
    const storedDoctors = JSON.parse(localStorage.getItem('doctors'));
    storedDoctors.forEach(doctor => {
        // Add to doctor select dropdown
        const option = document.createElement('option');
        option.value = doctor.id;
        option.textContent = `${doctor.name} - ${doctor.specialization}`;
        doctorSelect.appendChild(option);

        // Add to doctor list section (Card style)
        const doctorCard = document.createElement('div');
        doctorCard.classList.add('doctor-card');
        doctorCard.innerHTML = `
            <h3>${doctor.name}</h3>
            <p>${doctor.specialization}</p>
            <button onclick="selectDoctor(${doctor.id})">Book Appointment</button>
        `;
        doctorListDiv.appendChild(doctorCard);
    });

    // Handle doctor selection and populate available times
    doctorSelect.addEventListener('change', (e) => {
        const selectedDoctorId = e.target.value;
        populateTimeSlots(selectedDoctorId);
    });

    // Handle clicking on a doctor card to go to appointment page
    window.selectDoctor = (doctorId) => {
        doctorSelect.value = doctorId;
        populateTimeSlots(doctorId);
        openTab('appointments'); // Switch to the appointments tab
    }

    // Populate time slots based on selected doctor
    function populateTimeSlots(doctorId) {
        const selectedDoctor = storedDoctors.find(d => d.id == doctorId);
        timeSelect.innerHTML = ''; // Clear existing time options

        selectedDoctor.availableTimes.forEach(time => {
            const timeOption = document.createElement('option');
            timeOption.value = time;
            timeOption.textContent = time;
            timeSelect.appendChild(timeOption);
        });
    }

    // Handle appointment booking
    appointmentForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const doctorId = doctorSelect.value;
        const date = document.getElementById('date').value;
        const time = timeSelect.value;

        const data = { doctorId, date, time };

        // Save appointment to localStorage
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.push(data);
        localStorage.setItem('appointments', JSON.stringify(appointments));

        // Show the updated list of appointments
        displayAppointments();

        alert('Appointment booked successfully!');
    });

    // Load and display the list of appointments
    function displayAppointments() {
        const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        historyListDiv.innerHTML = '';
        appointments.forEach((appointment, index) => {
            const doctor = storedDoctors.find(d => d.id == appointment.doctorId);
            const appointmentCard = document.createElement('div');
            appointmentCard.classList.add('appointment-card');
            appointmentCard.innerHTML = `
                <h3>Dr. ${doctor.name}</h3>
                <p>Appointment Date: ${appointment.date}</p>
                <p>Time: ${appointment.time}</p>
                <button onclick="cancelAppointment(${index})">Cancel</button>
            `;
            historyListDiv.appendChild(appointmentCard);
        });
    }

    // Function to cancel an appointment
    window.cancelAppointment = (index) => {
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.splice(index, 1);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        displayAppointments(); // Refresh the displayed appointments
    };

    // Initial load of appointments
    displayAppointments();

    // Function to switch tabs
    window.openTab = (tabName) => {
        // Hide all sections
        const sections = document.querySelectorAll('.tab-content');
        sections.forEach(section => {
            section.style.display = 'none';
        });

        // Show the selected tab
        document.getElementById(tabName).style.display = 'block';
    };

    // Set default tab (Home)
    openTab('home');
});
