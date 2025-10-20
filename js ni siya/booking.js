document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departDate').min = today;
    document.getElementById('returnDate').min = today;

    toggleReturnDate();
    
    setupBookingEventListeners();
});

function setupBookingEventListeners() {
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

    const flightTypeSelect = document.getElementById("flightType");
    if (flightTypeSelect) {
        flightTypeSelect.addEventListener("change", toggleReturnDate);
    }

    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function(e) {
            e.preventDefault();
            handleBookingSubmission();
        });
    }
}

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

function handleBookingSubmission() {
    const type = document.getElementById("flightType").value;
    const from = document.getElementById("from").value.trim();
    const to = document.getElementById("to").value.trim();
    const passengers = parseInt(document.getElementById("passengers").value) || 1;
    const departDate = document.getElementById("departDate").value;
    const returnDate = document.getElementById("returnDate").value;

    if (!from || !to || !departDate) {
        showAlertModal("Please fill in all required fields.");
        return;
    }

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

    bookingData = { type, from, to, passengers, departDate, returnDate };

    displayFlights(type);

    const bookingModal = document.getElementById("bookingModal");
    if (bookingModal) {
        bookingModal.classList.remove("show");
    }
}