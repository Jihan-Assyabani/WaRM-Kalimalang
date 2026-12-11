// =====================================
// WRM Map Initialization
// =====================================
var map = L.map('map').setView([-6.3, 107.1], 10);

// OSM tiles
L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '&copy; OpenStreetMap contributors'
    }
).addTo(map);


// =====================================
// Key WRM Landmarks/Infrastructure
// =====================================
var key_landmarks = [
    {
        coords: [-6.2492472, 106.9953392],
        name: "Bendung Bekasi",
        photo: "assets/images/syphon_bekasi.jpg",
        river: "Bekasi River",
        type: "Siphon",
        description: "Air dari Kalimalang melewati aliran Kali Bekasi tanpa bercampur melalui saluran di bawahnya (syphon) ."
    },
    {
        coords: [-6.2918308, 107.1152153],
        name: "Bendung Cikarang",
        photo: "assets/images/bendung_cikarang.jpg",
        river: "Cikarang River",
        type: "Bendung/Pintu Air",
        description: "Air dari Kalimalang bercampur dengan air dari Kali Cikarang kemudian dipisahkan kembali oleh pintu air dan Bendung Cikarang."
    },
    {
        coords: [-6.4468682, 107.3761718],
        name: "Bendung Curug Klari",
        photo: "assets/images/bendung_curug.jpg",
        river: "Citarum River",
        type: "Bendung/Pintu Air",
        description: "Titik 0 km saluran Kalimalang. Sebagian air Sungai Citarum dibelokkan ke saluran Kalimalang menggunakan pompa hidrolik."
    },
    {
        coords:[-6.3137944042473775, 107.1582927120729636],
        name: "Ekowisata Bambu Kuning",
        photo: "assets/images/ekowisata_bambu_kuning.jpg",
        river: "Kalimalang",
        type: "Pusat Konservasi",
        description: "Ekowisata Bambu Kuning memberdayakan perempuan untuk mengolah eceng gondok yang mempercepat sedimentasi saluran Kalimalang menjadi produk kerajinan bernilai ekonomi."
    },
    {
        coords:[-6.3292506286583663, 107.1712934830367487],
        name: "Greenhouse Tarum Barat Juara",
        photo: "assets/images/Greenhouse_kalimalang.jpeg",
        river: "Kalimalang",
        type: "Pusat Konservasi",
        description: "Greenhouse dikelola oleh Save Kali Cikarang/Yayasan Bambu sebagai basis gerakan konservasi di Kalimalang."
    }
];


// Create markers
key_landmarks.forEach(function(location) {

    var popupContent = `
        <div style="width:250px;">

            <h3>${location.name}</h3>

            <img src="${location.photo}"
                 alt="${location.name}"
                 style="width:100%; border-radius:5px;">

            <hr>

            <b>River:</b> ${location.river}<br>
            <b>Type:</b> ${location.type}<br>

            <p>${location.description}</p>

        </div>
    `;

    L.marker(location.coords)
        .addTo(map)
        .bindPopup(popupContent);

});


// =====================================
// WRM Layer Groups
// =====================================
var mainRiver = L.layerGroup().addTo(map);
var rivers = L.layerGroup().addTo(map);
var reservoirs = L.layerGroup().addTo(map);
var pollutants = L.layerGroup().addTo(map);
var boundaries = L.layerGroup().addTo(map);


// =====================================
// Reusable GeoJSON Loader
// =====================================
//function loadGeoJSON(path, layerGroup, style = {}) {
//
//    fetch(path)
//        .then(response => {
//            if (!response.ok) {
//                throw new Error(
//                    `HTTP ${response.status}: ${path}`
//                );
//            }
//            return response.json();
//        })
//        .then(data => {
//            L.geoJSON(data, {
//                style: style
//            }).addTo(layerGroup);
//
//            console.log("Loaded:", path);
//        })
//        .catch(error => {
//            console.error("GeoJSON loading error:", error);
//        });
//
//}


// =====================================
// Load WRM GeoJSON Data
// =====================================

// Load main river
fetch('wrm/rivers/kalimalang.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => {L.geoJSON(data, {
        style: {
            color: '#0754A5',
            weight: 4
        }
    }).addTo(mainRiver).bringToFront();
});

// Load remaining rivers
fetch('wrm/rivers/citarum_hulu.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: '#40B8D5',
            weight: 3
        }
    }).addTo(rivers));

fetch('wrm/rivers/cikarang_hulu.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: '#40B8D5',
            weight: 3
        }
    }).addTo(rivers));

fetch('wrm/rivers/cibeet_hulu.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: '#40B8D5',
            weight: 3
        }
    }).addTo(rivers));

fetch('wrm/rivers/cibeet_channel.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: '#40B8D5',
            weight: 3
        }
    }).addTo(rivers));

// Load reservoirs
fetch('wrm/lakes/jatiluhur.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data,{
        style:{
            color: '#1976d2',
            weight: 1.5,
            fillColor: '#42a5f5',
            fillOpacity: 0.5
        },

        onEachFeature: function(feature, layer) {
            var props = feature.properties;

            var popupContent = `
                <b>${props.TOPONYM || 'Reservoir'}</b><br>
                Type: ${props.NAMA_UNSUR || 'N/A'}<br>
                Area: ${props.LUAS_UNSUR || 'N/A'} ha
            `;

            layer.bindPopup(popupContent)
        }
    }).addTo(reservoirs).bringToFront());

// Load pollutants
fetch('wrm/pollutant_sources/floating_sanitary.geojson')
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        pointToLayer: function(feature, latlng) {
            return L.marker(latlng, {
                icon: L.icon({
                    iconUrl: 'assets/icons/hand_washing.svg',
                    iconSize: [12, 12],
                    iconAnchor: [6, 12]
                })
            });
        }
    }).addTo(pollutants));

fetch('wrm/pollutant_sources/floating_toilet.geojson')
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        pointToLayer: function(feature, latlng) {
            return L.marker(latlng, {
                icon: L.icon({
                    iconUrl: 'assets/icons/open_defecation.svg',
                    iconSize: [22, 22],
                    iconAnchor: [11, 22]
                })
            });
        }
    }).addTo(pollutants));

fetch('wrm/pollutant_sources/open_waste_dump.geojson')
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        pointToLayer: function(feature, latlng) {
            return L.marker(latlng, {
                icon: L.icon({
                    iconUrl: 'assets/icons/waste_dump.svg',
                    iconSize: [22, 22],
                    iconAnchor: [11, 22]
                })
            });
        }
    }).addTo(pollutants));

// Load boundaries
fetch('wrm/adm_boundaries/bekasi_kota.geojson') // <--------- make this as input
    .then(response => response.json())
    .then(data => L.geoJSON(data, {
        style: {
            color: 'black',
            weight: 1,
            fillOpacity: 0.05
        }
    }).addTo(boundaries));


// =====================================
// Layer Control
// =====================================
L.control.layers(null, {
    "Kalimalang": mainRiver,
    "Sungai sumber": rivers,
    "Waduk": reservoirs,
    "Sumber Pencemar": pollutants,
    "Batas Administratif": boundaries
}, {
    collapsed:false,
    position:'topright'
}).addTo(map);
