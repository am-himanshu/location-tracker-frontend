// Initialize Leaflet map
const map = L.map("map").setView([20, 77], 5); // Center on India

// OpenStreetMap tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Fetch and display locations
async function loadLocations() {
    try {
        const res = await fetch("https://location-server-aqap.onrender.com/locations");
        const locations = await res.json();

        // Clear previous markers
        if (window.markers) {
            window.markers.forEach(m => map.removeLayer(m));
        }
        window.markers = [];

        // Add new markers
        locations.forEach(loc => {
            const marker = L.marker([loc.latitude, loc.longitude])
                .addTo(map)
                .bindPopup(`<b>${loc.device}</b><br>${loc.latitude}, ${loc.longitude}<br>${new Date(loc.timestamp).toLocaleString()}`);
            window.markers.push(marker);
        });
    } catch (err) {
        console.error("Error loading locations:", err);
    }
}

// Auto-refresh every 10 seconds
loadLocations();
setInterval(loadLocations, 10000);
