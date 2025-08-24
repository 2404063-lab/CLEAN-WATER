// Original checkWater function for your button
function checkWater() {
 const resultDiv = document.getElementById("result");
 const safeSound = document.getElementById("safeSound");
 const unsafeSound = document.getElementById("unsafeSound");

 // Random safe/unsafe for testing
 const isSafe = Math.random() > 0.5;

 // Stop both first
 safeSound.pause();
 unsafeSound.pause();
 safeSound.currentTime = 0;
 unsafeSound.currentTime = 0;

 if (isSafe) {
 resultDiv.innerHTML = "<p>✅ Water is Safe</p>";
 safeSound.play().catch(err => console.log("Safe sound error:", err));
 } else {
 resultDiv.innerHTML = "<p>❌ Water is Unsafe</p>";
 unsafeSound.play().catch(err => console.log("Unsafe sound error:", err));
 }
}

// Google Maps initialization function (called once Maps API loads)
function initMap() {
 const map = new google.maps.Map(document.getElementById("map"), {
 center: { lat: 20.5937, lng: 78.9629 }, // Center map on India
 zoom: 5,
 });

 // When user clicks on map, get latitude and longitude and check water status
 map.addListener("click", (e) => {
 const lat = e.latLng.lat();
 const lng = e.latLng.lng();
 checkWaterAtLocation(lat, lng);
 });
}

// Fetch water status for a given lat/lng, update UI and play sounds
function checkWaterAtLocation(lat, lng) {
 fetch(`/check-water?lat=${lat}&lng=${lng}`)
 .then(res => res.json())
 .then(data => {
 const resultDiv = document.getElementById("result");
 const safeSound = document.getElementById("safeSound");
 const unsafeSound = document.getElementById("unsafeSound");

 // Stop sounds before playing new
 safeSound.pause();
 unsafeSound.pause();
 safeSound.currentTime = 0;
 unsafeSound.currentTime = 0;

 if (data.status === "safe") {
 resultDiv.innerHTML = `✅ Water at (${lat.toFixed(3)}, ${lng.toFixed(3)}) is Safe`;
 safeSound.play().catch(err => console.log("Safe sound error:", err));
 } else {
 resultDiv.innerHTML = `❌ Water at (${lat.toFixed(3)}, ${lng.toFixed(3)}) is Unsafe`;
 unsafeSound.play().catch(err => console.log("Unsafe sound error:", err));
 }
 })
 .catch(err => {
 console.error("Error fetching water status:", err);
 });
}