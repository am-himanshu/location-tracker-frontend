document.getElementById("helloBtn").addEventListener("click", () => {
    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const deviceName = "MyDevice"; // Change if you want

            // 1️⃣ Send location to backend
            fetch("https://location-server-aqap.onrender.com/location", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ latitude: lat, longitude: lon, device: deviceName })
            })
            .then(res => res.json())
            .then(data => alert("Location sent!"))
            .catch(err => console.error("Error sending location:", err));

            // 2️⃣ WhatsApp optional
            const message = `📍 My Location:\nLatitude: ${lat}\nLongitude: ${lon}\n🗺️ Map: https://www.google.com/maps?q=${lat},${lon}`;
            const phoneNumber = "919235951295"; // replace with your number
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, "_blank");
        },
        () => alert("Location permission denied")
    );
});
