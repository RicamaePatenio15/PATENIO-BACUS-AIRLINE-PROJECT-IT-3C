const oneWayTemplates = [
    { flightNo: "AR 101", from: "Manila", to: "Cebu", time: "08:00 AM", basePrice: 3500, seats: 20, hours: 1.5, fareType: "Promo Fare", terminal: "Terminal A", departDate: "2025-11-10" },
    { flightNo: "AB 202", from: "Cebu", to: "Davao", time: "10:30 AM", basePrice: 4200, seats: 15, hours: 2, fareType: "Regular", terminal: "Terminal B", departDate: "2025-11-11" },
    { flightNo: "EB 303", from: "Manila", to: "Japan", time: "01:00 PM", basePrice: 28000, seats: 10, hours: 4, fareType: "Promo Fare", terminal: "Terminal A", departDate: "2025-11-12" },
    { flightNo: "RM 404", from: "Davao", to: "Singapore", time: "09:15 AM", basePrice: 32000, seats: 18, hours: 3.5, fareType: "Regular", terminal: "Terminal B", departDate: "2025-11-13" },
    { flightNo: "AC 505", from: "Cebu", to: "Boracay", time: "11:45 AM", basePrice: 4500, seats: 12, hours: 1.75, fareType: "Promo Fare", terminal: "Terminal A", departDate: "2025-11-14" },
    { flightNo: "AR 106", from: "Manila", to: "Palawan", time: "02:30 PM", basePrice: 5500, seats: 8, hours: 2.5, fareType: "Regular", terminal: "Terminal B", departDate: "2025-12-05" },
    { flightNo: "AB 207", from: "Manila", to: "Seoul", time: "07:45 AM", basePrice: 25000, seats: 14, hours: 4.5, fareType: "Promo Fare", terminal: "Terminal A", departDate: "2025-12-06" },
    { flightNo: "EB 308", from: "Manila", to: "Hong Kong", time: "10:00 AM", basePrice: 18000, seats: 20, hours: 2.5, fareType: "Regular", terminal: "Terminal B", departDate: "2025-12-07" },
    { flightNo: "RM 409", from: "Manila", to: "Sydney", time: "05:30 PM", basePrice: 48000, seats: 12, hours: 7.5, fareType: "Regular", terminal: "Terminal C", departDate: "2025-12-08" },
    { flightNo: "AC 510", from: "Manila", to: "Dubai", time: "09:30 PM", basePrice: 52000, seats: 16, hours: 9, fareType: "Promo Fare", terminal: "Terminal C", departDate: "2025-12-09" },
    { flightNo: "AR 111", from: "Manila", to: "Bali", time: "04:00 PM", basePrice: 25000, seats: 14, hours: 4, fareType: "Regular", terminal: "Terminal A", departDate: "2026-01-10" }
];

const roundTripTemplates = [
    { flightNo: "AR 201", from: "Manila", to: "Cebu", depart: "07:00 AM", return: "05:00 PM", basePrice: 6000, seats: 25, hours: 1.5, fareType: "Regular", terminal: "Terminal A", departDate: "2025-11-10", returnDate: "2025-11-17" },
    { flightNo: "AB 302", from: "Cebu", to: "Davao", depart: "09:00 AM", return: "06:30 PM", basePrice: 7500, seats: 18, hours: 2, fareType: "Promo Fare", terminal: "Terminal B", departDate: "2025-11-11", returnDate: "2025-11-18" },
    { flightNo: "EB 403", from: "Manila", to: "Japan", depart: "11:00 AM", return: "07:00 PM", basePrice: 58000, seats: 12, hours: 4, fareType: "Regular", terminal: "Terminal A", departDate: "2025-11-12", returnDate: "2025-11-19" },
    { flightNo: "RM 504", from: "Davao", to: "Singapore", depart: "08:30 AM", return: "04:30 PM", basePrice: 64000, seats: 20, hours: 3.5, fareType: "Promo Fare", terminal: "Terminal B", departDate: "2025-11-13", returnDate: "2025-11-20" },
    { flightNo: "AC 605", from: "Cebu", to: "Boracay", depart: "10:15 AM", return: "06:15 PM", basePrice: 8800, seats: 15, hours: 1.75, fareType: "Regular", terminal: "Terminal A", departDate: "2025-11-14", returnDate: "2025-11-21" },
    { flightNo: "AR 206", from: "Manila", to: "Palawan", depart: "01:00 PM", return: "08:00 PM", basePrice: 10500, seats: 10, hours: 2.5, fareType: "Promo Fare", terminal: "Terminal B", departDate: "2025-12-05", returnDate: "2025-12-12" },
    { flightNo: "AB 307", from: "Manila", to: "Seoul", depart: "08:00 AM", return: "05:00 PM", basePrice: 49000, seats: 16, hours: 4.5, fareType: "Promo Fare", terminal: "Terminal A", departDate: "2025-12-06", returnDate: "2025-12-13" },
    { flightNo: "EB 408", from: "Manila", to: "Hong Kong", depart: "09:00 AM", return: "06:00 PM", basePrice: 38000, seats: 18, hours: 2.5, fareType: "Regular", terminal: "Terminal B", departDate: "2025-12-07", returnDate: "2025-12-14" },
    { flightNo: "RM 509", from: "Manila", to: "Sydney", depart: "06:00 PM", return: "04:00 PM", basePrice: 89000, seats: 10, hours: 7.5, fareType: "Regular", terminal: "Terminal C", departDate: "2025-12-08", returnDate: "2025-12-15" },
    { flightNo: "AC 610", from: "Manila", to: "Bali", depart: "02:30 PM", return: "11:00 AM", basePrice: 49000, seats: 14, hours: 4, fareType: "Regular", terminal: "Terminal A", departDate: "2026-01-10", returnDate: "2026-01-17" }
];

// Generate flights based on search criteria
function generateFlights(type, departDate, returnDate, from, to) {
    const flightTemplates = type === "oneway" ? oneWayTemplates : roundTripTemplates;
    const availableFlights = [];
    
    // Filter flights by route
    const matchingRouteFlights = flightTemplates.filter(function(template) {
        const fromMatches = template.from.toLowerCase() === from.toLowerCase();
        const toMatches = template.to.toLowerCase() === to.toLowerCase();
        return fromMatches && toMatches;
    });
    
    // Filter flights by date
    const matchingDateFlights = matchingRouteFlights.filter(function(template) {
        if (type === "oneway") {
            return template.departDate === departDate;
        } else {
            const departDateMatches = template.departDate === departDate;
            const returnDateMatches = template.returnDate === returnDate;
            return departDateMatches && returnDateMatches;
        }
    });
    
    if (matchingDateFlights.length === 0) {
        return [];
    }
    
    // Generate 3-5 flight options
    const numberOfFlightsToGenerate = Math.min(5, Math.max(3, matchingDateFlights.length));
    
    for (let i = 0; i < numberOfFlightsToGenerate; i++) {
        const templateIndex = i % matchingDateFlights.length;
        const template = matchingDateFlights[templateIndex];
        
        // Add some price variation
        const priceVariation = Math.floor(Math.random() * 1000) - 500;
        const flight = {
            ...template,
            price: Math.max(1000, template.basePrice + priceVariation)
        };
        
        // Add some seat variation
        const seatVariation = Math.floor(Math.random() * 10);
        flight.seats = Math.max(5, template.seats - seatVariation);
        
        availableFlights.push(flight);
    }
    
    return availableFlights;
}

// Display flight results
function displayFlights(type) {
    const existingModal = document.getElementById('resultsModal');
    if (existingModal) {
        existingModal.remove();
    }

    const fromValue = document.getElementById("from").value.trim();
    const toValue = document.getElementById("to").value.trim();
    const departDate = document.getElementById("departDate").value;
    const returnDate = document.getElementById("returnDate").value;

    const flights = generateFlights(type, departDate, returnDate, fromValue, toValue);

    // Create results modal
    const resultsModal = document.createElement('div');
    resultsModal.id = 'resultsModal';
    resultsModal.className = 'modal results-modal';
    resultsModal.innerHTML = `
        <div class="modal-content results-content">
            <span class="close" id="closeResults">&times;</span>
            <h2><i class="fas fa-plane"></i> Flight Results - ${type === 'oneway' ? 'One Way' : 'Round Trip'}</h2>
            <div class="search-info">
                <p><strong>Route:</strong> ${fromValue} → ${toValue}</p>
                <p><strong>Departure Date:</strong> ${formatDate(departDate)}</p>
                ${type === 'roundtrip' ? `<p><strong>Return Date:</strong> ${formatDate(returnDate)}</p>` : ''}
                <p><strong>Passengers:</strong> ${bookingData.passengers}</p>
            </div>
            <div id="flightContainer" class="flight-list"></div>
        </div>
    `;
    document.body.appendChild(resultsModal);

    // Set up event listeners for results modal
    const closeResultsBtn = document.getElementById('closeResults');
    closeResultsBtn.addEventListener('click', () => {
        resultsModal.classList.add('hide');
        setTimeout(() => resultsModal.remove(), 300);
    });

    resultsModal.addEventListener('click', (e) => {
        if (e.target === resultsModal) {
            resultsModal.classList.add('hide');
            setTimeout(() => resultsModal.remove(), 300);
        }
    });

    const container = document.getElementById('flightContainer');
    container.innerHTML = "";

    // Handle no flights available
    if (flights.length === 0) {
        resultsModal.classList.add('hide');
        setTimeout(() => resultsModal.remove(), 300);
        
        const dateInfo = type === 'roundtrip' 
            ? `Departure: ${formatDate(departDate)} and Return: ${formatDate(returnDate)}`
            : `Departure: ${formatDate(departDate)}`;
        
        showAlertModal(`No flights available from ${fromValue} to ${toValue} on ${dateInfo}. Please try different dates or routes.`);
        return;
    }

    // Display available flights
    flights.forEach(flight => {
        const card = document.createElement("div");
        card.classList.add("flight-card");
        
        const departTime = flight.time || flight.depart;
        const returnTime = flight.return;
        
        card.innerHTML = `
            <div class="flight-header">
                <h3>${flight.flightNo}</h3>
                <span class="fare-type ${flight.fareType.toLowerCase().replace(' ', '-')}">${flight.fareType}</span>
            </div>
            
            <div class="flight-route">
                <div class="route-info">
                    <span class="airport">${flight.from}</span>
                    <span class="arrow">→</span>
                    <span class="airport">${flight.to}</span>
                </div>
            </div>
            
            <div class="flight-details">
                <div class="time-info">
                    <div class="departure">
                        <label>Departure:</label>
                        <span class="time">${departTime}</span>
                        <span class="date">${formatDate(flight.departDate)}</span>
                    </div>
                    ${returnTime ? `
                    <div class="return">
                        <label>Return:</label>
                        <span class="time">${returnTime}</span>
                        <span class="date">${formatDate(flight.returnDate)}</span>
                    </div>
                    ` : ''}
                </div>
                
                <div class="flight-info">
                    <div class="info-item">
                        <label>Duration:</label>
                        <span>${flight.hours}h</span>
                    </div>
                    <div class="info-item">
                        <label>Terminal:</label>
                        <span>${flight.terminal}</span>
                    </div>
                    <div class="info-item">
                        <label>Seats Available:</label>
                        <span class="seats">${flight.seats}</span>
                    </div>
                </div>
            </div>
            
            <div class="flight-price">
                <span class="price">₱${flight.price.toLocaleString()}</span>
                <button class="select-btn">Select Flight</button>
            </div>
        `;
        container.appendChild(card);
    });

    // Show the modal
    resultsModal.classList.add('show');

    // Add event listeners for select buttons
    resultsModal.addEventListener('click', (e) => {
        if (e.target.classList.contains('select-btn')) {
            const card = e.target.closest('.flight-card');
            const flightNo = card.querySelector('h3').textContent;
            const seatsSpan = card.querySelector('.seats');
            const seats = parseInt(seatsSpan.textContent);
            const passengers = parseInt(document.getElementById("passengers").value) || 1;

            // Check seat availability
            if (seats < passengers) {
                showAlertModal(`Not enough seats available. Only ${seats} seats left.`);
                return;
            }

            // Find and store selected flight
            selectedFlight = flights.find(f => f.flightNo === flightNo);
            bookingData.flight = selectedFlight;

            showAlertModal(`Selected flight ${flightNo}! Proceeding to passenger details.`, () => {
                resultsModal.classList.add('hide');
                setTimeout(() => resultsModal.remove(), 300);

                // Open passenger modal
                const passengerModal = document.getElementById('passengerModal');
                initializePassengerSystem();
                passengerModal.classList.add('show');
            });
        }
    });
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}