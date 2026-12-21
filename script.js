
// ========================================
// JAVIER, LEYTE HAZARD & EVACUATION WEBGIS
// ========================================

// DATA FROM THE UPLOADED CSV
const records = [
  {
    category:"Municipal Compound",
    subcategory:"Command Center (New Bldg.)",
    risk:"Civic / Command",
    name:"Javier Municipal Hall / MDRRMO Command Post (New Bldg.)",
    barangay:"Poblacion Zone 1",
    lat:10.79443,
    lng:124.93571,
    nearest:"",
    notes:"10° 47′ 40″ N, 124° 56′ 09″ E; New Municipal Building housing the MDRRMO Operations Center and primary emergency dispatch hub."
  },
  {
    category:"Municipal Compound",
    subcategory:"Municipal Compound (Old Bldg.)",
    risk:"Civic / Compound",
    name:"Javier Old Municipal Building",
    barangay:"Poblacion Zone 1",
    lat:10.79422,
    lng:124.93597,
    nearest:"",
    notes:"10° 47′ 39″ N, 124° 56′ 10″ E; Adjacent civic building inside the Javier Municipal Compound supporting administrative and relief logistics."
  },
  {
    category:"Flood",
    subcategory:"Flood-Prone Area",
    risk:"High",
    name:"Brgy. Picas Norte",
    barangay:"Picas Norte",
    lat:10.7747,
    lng:124.9888,
    nearest:"Javier Municipal Evacuation Center in Brgy. Sta. Cruz (4.24 km W)",
    notes:"Coastal and Bito River floodplain (~4.5 m ASL); prone to river swelling and storm surge."
  },
  {
    category:"Flood",
    subcategory:"Flood-Prone Area",
    risk:"High",
    name:"Brgy. Batug",
    barangay:"Batug",
    lat:10.7775,
    lng:124.9952,
    nearest:"Javier Municipal Evacuation Center in Brgy. Sta. Cruz (4.90 km W)",
    notes:"Coastal and Bito River outlet (~6.8 m ASL); low-lying river mouth inundation."
  },
  {
    category:"Flood",
    subcategory:"Flood-Prone Area",
    risk:"High",
    name:"Brgy. Calzada",
    barangay:"Calzada",
    lat:10.7773,
    lng:124.9994,
    nearest:"Javier Municipal Evacuation Center in Brgy. Sta. Cruz (5.36 km W)",
    notes:"Coastal plain (~8.2 m ASL); borders Leyte Gulf and Bito River drainage basin."
  },
  {
    category:"Flood",
    subcategory:"Flood-Prone Area",
    risk:"Moderate",
    name:"Brgy. Odiong",
    barangay:"Odiong",
    lat:10.7529,
    lng:124.9212,
    nearest:"Manlilisid Elementary School / Covered Court (2.13 km E)",
    notes:"Riverine valley (~29.6 m ASL); sits along Sangat and Bito river tributaries."
  },
  {
    category:"Flood",
    subcategory:"Flood-Prone Area",
    risk:"Moderate",
    name:"Brgy. Rizal",
    barangay:"Rizal",
    lat:10.7778,
    lng:124.9565,
    nearest:"Javier Municipal Evacuation Center in Brgy. Sta. Cruz (0.75 km NW)",
    notes:"Lake Bito basin margin (~18.3 m ASL); agricultural plain west of Lake Bito."
  },
  {
    category:"Flood",
    subcategory:"Flood-Prone Area",
    risk:"Low",
    name:"Brgy. Poblacion Zone 2",
    barangay:"Poblacion Zone 2",
    lat:10.7904,
    lng:124.9355,
    nearest:"Javier Central School (0.27 km NE) or Javier National High School (0.46 km SE)",
    notes:"Urban town center (~33.2 m ASL); localized street drainage accumulation during heavy rain."
  },
  {
    category:"Landslide",
    subcategory:"Landslide-Prone Area",
    risk:"High",
    name:"Brgy. Guindapunan",
    barangay:"Guindapunan",
    lat:10.7588,
    lng:124.9009,
    nearest:"Manlilisid Elementary School / Covered Court (4.39 km E)",
    notes:"Highland divide (~312.8 m ASL); steep roadcuts in upper Cadac-an/Bito watershed."
  },
  {
    category:"Landslide",
    subcategory:"Landslide-Prone Area",
    risk:"High",
    name:"Brgy. Manarug",
    barangay:"Manarug",
    lat:10.8173,
    lng:124.9007,
    nearest:"Brgy. Binulho Evacuation Center (1.72 km SE)",
    notes:"Northwestern upland (~96.4 m ASL); steep mountain slopes near Mount Mahagnao."
  },
  {
    category:"Landslide",
    subcategory:"Landslide-Prone Area",
    risk:"High",
    name:"Brgy. Caraye",
    barangay:"Caraye",
    lat:10.7202,
    lng:124.9256,
    nearest:"Manlilisid Elementary School / Covered Court (4.04 km NNE)",
    notes:"Southern upland (~86.0 m ASL); steep terrain along Buga River and Abuyog boundary."
  },
  {
    category:"Landslide",
    subcategory:"Landslide-Prone Area",
    risk:"Moderate",
    name:"Brgy. Binulho Slopes",
    barangay:"Binulho",
    lat:10.809,
    lng:124.914,
    nearest:"Brgy. Binulho Evacuation Center (0.35 km S)",
    notes:"Western mountain range; steep highland slopes bordering Baybay mountain divide."
  },
  {
    category:"Landslide",
    subcategory:"Landslide-Prone Area",
    risk:"Moderate",
    name:"Brgy. Laray",
    barangay:"Laray",
    lat:10.7973,
    lng:124.9244,
    nearest:"Javier Central School (1.58 km ESE)",
    notes:"Western foothill (~51.6 m ASL); sloping terrain transitioning toward western ridges."
  },
  {
    category:"Landslide",
    subcategory:"Landslide-Prone Area",
    risk:"Low",
    name:"Brgy. Malitbogay",
    barangay:"Malitbogay",
    lat:10.7755,
    lng:124.923,
    nearest:"Javier National High School (2.35 km NE)",
    notes:"Interior foothill (~34.6 m ASL); rolling slopes along upper river valleys."
  },
  {
    category:"Evacuation Center",
    subcategory:"Primary Municipal Hub",
    risk:"Safe",
    name:"Javier Municipal Evacuation Center",
    barangay:"Santa Cruz",
    lat:10.781,
    lng:124.9505,
    nearest:"",
    notes:"Capacity: ~400–500 persons (~100 families); DPWH-built standard multi-purpose evacuation hub."
  },
  {
    category:"Evacuation Center",
    subcategory:"Designated Shelter",
    risk:"Safe",
    name:"Brgy. Binulho Evacuation Center",
    barangay:"Binulho",
    lat:10.8065,
    lng:124.9145,
    nearest:"",
    notes:"Capacity: ~150–250 persons (~30–50 families); dedicated highland barangay shelter."
  },
  {
    category:"Evacuation Center",
    subcategory:"Designated School Shelter",
    risk:"Safe",
    name:"Javier National High School",
    barangay:"Poblacion Zone 1",
    lat:10.789,
    lng:124.9395,
    nearest:"",
    notes:"Capacity: ~600–900 persons (~120–180 families); primary secondary school evacuation campus."
  },
  {
    category:"Evacuation Center",
    subcategory:"Designated School Shelter",
    risk:"Safe",
    name:"Javier Central School",
    barangay:"Poblacion Zone 1",
    lat:10.7916,
    lng:124.9376,
    nearest:"",
    notes:"Capacity: ~500–750 persons (~100–150 families); central elementary school shelter."
  },
  {
    category:"Evacuation Center",
    subcategory:"Designated School Shelter",
    risk:"Safe",
    name:"Manlilisid Elementary School / Court",
    barangay:"Manlilisid",
    lat:10.7533,
    lng:124.9407,
    nearest:"",
    notes:"Capacity: ~250–400 persons (~50–80 families); designated southern valley shelter."
  }
];

// ========================================
// BUILD GEOJSON
// ========================================

const javierGeoJSON = {
  type:"FeatureCollection",
  name:"Javier_Leyte_Hazard_and_Evacuation",
  features:records.map(item => ({
    type:"Feature",
    geometry:{
      type:"Point",
      coordinates:[item.lng,item.lat]
    },
    properties:{
      Category:item.category,
      Subcategory:item.subcategory,
      Risk_or_Status:item.risk,
      Name:item.name,
      Barangay:item.barangay,
      Latitude:item.lat,
      Longitude:item.lng,
      Nearest_Evacuation:item.nearest || null,
      Capacity_or_Notes:item.notes
    }
  }))
};

// ========================================
// MAP SETUP
// ========================================

const javierCenter = [10.7780,124.9450];

const map = L.map("map").setView(javierCenter,12);

const topoLayer = L.tileLayer(
  "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
  {
    maxZoom:17,
    attribution:"OpenTopoMap (CC-BY-SA)"
  }
).addTo(map);

const osmLayer = L.tileLayer(
  "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  {
    maxZoom:19,
    attribution:"OpenStreetMap contributors"
  }
);

const satLayer = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom:19,
    attribution:"Tiles Esri"
  }
);

L.control.layers({
  "Topographic Terrain":topoLayer,
  "Street Map":osmLayer,
  "Satellite Imagery":satLayer
}).addTo(map);

// ========================================
// HELPERS
// ========================================

function getCategory(item) {
  return item.properties.Category;
}

function getRisk(item) {
  return item.properties.Risk_or_Status;
}

function getName(item) {
  return item.properties.Name;
}

function getBarangay(item) {
  return item.properties.Barangay;
}

function getLat(item) {
  return item.properties.Latitude;
}

function getLng(item) {
  return item.properties.Longitude;
}

// ========================================
// RISK COLORS
// ========================================

function getRiskPalette(risk) {
  const colors = {
    High:{
      hex:"#dc2626",
      rgba:"rgba(220,38,38,0.24)"
    },
    Moderate:{
      hex:"#d97706",
      rgba:"rgba(217,119,6,0.24)"
    },
    Low:{
      hex:"#0284c7",
      rgba:"rgba(2,132,199,0.24)"
    },
    Safe:{
      hex:"#059669",
      rgba:"rgba(5,150,105,0.24)"
    }
  };

  return colors[risk] || {
    hex:"#7c3aed",
    rgba:"rgba(124,58,237,0.24)"
  };
}

// ========================================
// MARKER CREATION
// ========================================

function createMinimalIcon(
  strokeHex,
  fillRgba,
  shapeClass,
  size,
  showCoreDot,
  doubleRing
) {
  const el = document.createElement("div");

  el.className = "min-pin " + shapeClass;
  el.style.width = size + "px";
  el.style.height = size + "px";
  el.style.border = "2.5px solid " + strokeHex;
  el.style.backgroundColor = fillRgba;

  el.style.boxShadow = doubleRing
    ? "0 0 0 2.5px white, 0 0 0 4.5px " + strokeHex
    : "0 2px 6px rgba(15,23,42,0.25)";

  if (showCoreDot) {
    const core = document.createElement("span");
    core.className = "pin-dot-core";
    core.style.backgroundColor = strokeHex;
    el.appendChild(core);
  }

  return L.divIcon({
    className:"",
    html:el,
    iconSize:L.point(size,size),
    iconAnchor:L.point(size/2,size/2),
    popupAnchor:L.point(0,-size/2)
  });
}

function getMarkerVisual(item) {
  const category = getCategory(item);
  const risk = getRisk(item);
  const pal = getRiskPalette(risk);

  if (category === "Flood") {
    return createMinimalIcon(
      pal.hex,pal.rgba,"pin-flood",22,true,false
    );
  }

  if (category === "Landslide") {
    return createMinimalIcon(
      pal.hex,pal.rgba,"pin-landslide",20,true,false
    );
  }

  if (category === "Evacuation Center") {
    const preferred = getName(item)
      .toLowerCase()
      .includes("javier municipal evacuation");

    return createMinimalIcon(
      "#059669",
      "rgba(5,150,105,0.24)",
      preferred ? "pin-hub" : "pin-evac",
      preferred ? 24 : 20,
      true,
      preferred
    );
  }

  // MUNICIPAL COMPOUND MARKERS
  return createMinimalIcon(
    "#7c3aed",
    "rgba(124,58,237,0.24)",
    "pin-hub",
    22,
    true,
    true
  );
}

// ========================================
// POPUP DETAILS
// ========================================

function buildPopup(item) {
  const pal = getRiskPalette(getRisk(item));

  const box = document.createElement("div");
  box.className = "popup-box";

  const badge = document.createElement("span");
  badge.className = "popup-badge";
  badge.style.backgroundColor = pal.hex;
  badge.textContent =
    getCategory(item) + " • " + getRisk(item);

  box.appendChild(badge);

  const heading = document.createElement("h3");
  heading.textContent = getName(item);
  box.appendChild(heading);

  const subcategory = document.createElement("p");
  subcategory.textContent =
    "Subcategory: " + item.properties.Subcategory;
  box.appendChild(subcategory);

  const location = document.createElement("p");
  location.textContent =
    "Barangay: " + getBarangay(item) + ", Javier, Leyte";
  box.appendChild(location);

  const coordinates = document.createElement("p");
  coordinates.textContent =
    "Coordinates: " +
    getLat(item).toFixed(5) + "° N, " +
    getLng(item).toFixed(5) + "° E";
  box.appendChild(coordinates);

  if (item.properties.Nearest_Evacuation) {
    const nearest = document.createElement("div");
    nearest.className = "popup-nearest";
    nearest.textContent =
      "Nearest Evacuation: " +
      item.properties.Nearest_Evacuation;
    box.appendChild(nearest);
  }

  const notes = document.createElement("p");
  notes.textContent =
    "Details: " + item.properties.Capacity_or_Notes;
  box.appendChild(notes);

  return box;
}

// ========================================
// MAP MARKERS AND DIRECTORY
// ========================================

const markersLayer = L.layerGroup().addTo(map);

function updateMap() {
  markersLayer.clearLayers();

  const listEl = document.getElementById("feature-list");
  listEl.innerHTML = "";

  const checkedCats = Array.from(
    document.querySelectorAll(".layer-filter:checked")
  ).map(cb => cb.value);

  const riskVal =
    document.getElementById("risk-filter").value;

  const filtered = javierGeoJSON.features.filter(item => {
    const category = getCategory(item);
    const risk = getRisk(item);

    return (
      checkedCats.includes(category) &&
      (riskVal === "ALL" || risk === riskVal)
    );
  });

  document.getElementById("feature-count").textContent =
    filtered.length;

  filtered.forEach(item => {
    const lat = getLat(item);
    const lng = getLng(item);
    const pal = getRiskPalette(getRisk(item));

    const marker = L.marker(
      [lat,lng],
      {icon:getMarkerVisual(item)}
    );

    marker.bindPopup(buildPopup(item));
    marker.addTo(markersLayer);

    const li = document.createElement("li");
    li.style.borderLeftColor = pal.hex;

    const title = document.createElement("strong");
    title.textContent = getName(item);
    li.appendChild(title);

    const sub = document.createElement("small");
    sub.textContent =
      getCategory(item) +
      " (" + getRisk(item) + ")" +
      " • Brgy. " + getBarangay(item);

    li.appendChild(sub);

    li.addEventListener("click",() => {
      map.flyTo([lat,lng],15,{duration:0.8});
      marker.openPopup();
    });

    listEl.appendChild(li);
  });
}

// ========================================
// FILTER EVENTS
// ========================================

document.querySelectorAll(".layer-filter")
  .forEach(cb => {
    cb.addEventListener("change",updateMap);
  });

document.getElementById("risk-filter")
  .addEventListener("change",updateMap);

// ========================================
// RESET MAP
// ========================================

document.getElementById("btn-reset-view")
  .addEventListener("click",() => {
    map.flyTo(javierCenter,12,{duration:0.8});
  });

// ========================================
// DOWNLOAD FILE FUNCTION
// ========================================

function downloadFile(content,filename,mimeType) {
  const blob = new Blob(
    [content],
    {type:mimeType}
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(url);
  },1000);
}

// ========================================
// DOWNLOAD GEOJSON
// ========================================

document.getElementById("download-geojson")
  .addEventListener("click",() => {
    downloadFile(
      JSON.stringify(javierGeoJSON,null,2),
      "javier_leyte.geojson",
      "application/geo+json"
    );
  });

// ========================================
// DOWNLOAD CSV
// ========================================

function escapeCSV(value) {
  const text = String(value ?? "");
  return '"' + text.replace(/"/g,'""') + '"';
}

document.getElementById("download-csv")
  .addEventListener("click",() => {

    const headers = [
      "Category",
      "Subcategory",
      "Risk_or_Status",
      "Name",
      "Barangay",
      "Latitude",
      "Longitude",
      "Nearest_Evacuation",
      "Capacity_or_Notes"
    ];

    const rowsForCSV = records.map(item => [
      item.category,
      item.subcategory,
      item.risk,
      item.name,
      item.barangay,
      item.lat,
      item.lng,
      item.nearest,
      item.notes
    ]);

    const csv = "\uFEFF" + [
      headers.map(escapeCSV).join(","),
      ...rowsForCSV.map(row =>
        row.map(escapeCSV).join(",")
      )
    ].join("\r\n");

    downloadFile(
      csv,
      "javier_leyte.csv",
      "text/csv;charset=utf-8;"
    );
  });

// ========================================
// RUN MAP
// ========================================

updateMap();

setTimeout(() => {
  map.invalidateSize();
},300);
