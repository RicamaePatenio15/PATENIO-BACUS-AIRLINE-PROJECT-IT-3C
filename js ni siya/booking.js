// Initialize the booking system
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum dates for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departDate').min = today;
    document.getElementById('returnDate').min = today;
    
    // Initialize return date visibility
    toggleReturnDate();
    
    // Set up event listeners
    setupBookingEventListeners();
});

// Set up booking modal event listeners
function setupBookingEventListeners() {
    // Booking modal open/close
    const openBookingButton = document.getElementById("openBooking");
    const bookingModal = document.getElementById("bookingModal");
    const closeButtons = document.querySelectorAll(".close");

    if (openBookingButton && bookingModal) {
        openBookingButton.addEventListener("click", function() {
            bookingModal.classList.add("show");
        });
    }

    closeButtons.forEach(closeBtn => {
        closeBtn.addEventListener("click", function() {
            const modal = this.closest(".modal");
            if (modal) {
                modal.classList.remove("show");
            }
        });
    });

    // Flight type change listener
    const flightTypeSelect = document.getElementById("flightType");
    if (flightTypeSelect) {
        flightTypeSelect.addEventListener("change", toggleReturnDate);
    }

    // Booking form submission
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function(e) {
            e.preventDefault();
            handleBookingSubmission();
        });
    }
}

// Toggle return date visibility based on flight type
function toggleReturnDate() {
    const selectedFlightType = document.getElementById('flightType').value;
    const returnDateGroup = document.getElementById('returnDateGroup');
    const returnDateInput = document.getElementById('returnDate');

    if (returnDateGroup && returnDateInput) {
        if (selectedFlightType === 'oneway') {
            returnDateGroup.style.display = 'none';
            returnDateInput.required = false;
        } else {
            returnDateGroup.style.display = 'block';
            returnDateInput.required = true;
        }
    }
}

// Handle booking form submission
function handleBookingSubmission() {
    const type = document.getElementById("flightType").value;
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const passengers = parseInt(document.getElementById("passengers").value) || 1;
    const departDate = document.getElementById("departDate").value;
    const returnDate = document.getElementById("returnDate").value;

    // Validate required fields
    if (!from || !to || !departDate) {
        showAlertModal("Please fill in all required fields.");
        return;
    }

    // Validate dates
    const today = new Date().toISOString().split('T')[0];
    if (departDate < today) {
        showAlertModal("Departure date cannot be in the past.");
        return;
    }

    if (type === 'roundtrip' && returnDate) {
        if (returnDate < departDate) {
            showAlertModal("Return date cannot be before departure date.");
            return;
        }
    }

    // Store booking data
    bookingData = { type, from, to, passengers, departDate, returnDate };

    // Search for flights
    displayFlights(type);

    // Close booking modal
    const bookingModal = document.getElementById("bookingModal");
    if (bookingModal) {
        bookingModal.classList.remove("show");
    }
}