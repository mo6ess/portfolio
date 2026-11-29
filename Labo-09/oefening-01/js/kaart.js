const kaart = L.map("kaart").setView([51.2172, 4.4211], 17);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// een speld met een tekstballon die meteen openstaat
L.marker([51.2172, 4.4211])
    .addTo(kaart)
    .bindPopup("Station Antwerpen-Centraal")
    .openPopup();

// een rechthoek rond het station
L.rectangle([[51.2182, 4.4195], [51.2162, 4.4227]], { color: "#e60005", weight: 2 }).addTo(kaart)