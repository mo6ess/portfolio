const kaart = L.map("kaart").setView([51.162518, 4.157041], 16);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

L.marker([51.162518, 4.157041])
.addTo(kaart)
.bindPopup("Wittemolen, Gladiolenstraat")
.openPopup();
