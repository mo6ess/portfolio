const kaart = L.map("kaart").setView([51.1647, 4.1395], 16);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

const logo = L.icon({
    iconUrl: "assets/images/logo-marker.svg",
    iconSize: [48, 48],
    iconAnchor: [24, 24],
    popupAnchor: [0, -26]
});

L.marker([51.1647, 4.1395], { icon: logo, alt: "Moesa op de Grote Markt in Sint-Niklaas", title: "Sint-Niklaas, Grote Markt" })
    .addTo(kaart)
    .bindPopup("Sint-Niklaas, Grote Markt")
    .openPopup();