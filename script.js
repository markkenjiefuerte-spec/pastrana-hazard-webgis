// =========================================================================
// MODULE 4: Initialize Leaflet Map (Centered on Pastrana, Leyte)
// =========================================================================
const PASTRANA_CENTER = [11.1325, 124.8858];
const INITIAL_ZOOM = 13;

const map = L.map("map").setView(PASTRANA_CENTER, INITIAL_ZOOM);

// =========================================================================
// MODULE 5: Raster Tiles & Switching Basemaps
// =========================================================================
const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "&copy; OpenStreetMap contributors"
});

const esriSatellite = L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  {
    maxZoom: 19,
    attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics"
  }
);

osmLayer.addTo(map);

const baseMaps = {
  "Street & Barangay Map (OSM)": osmLayer,
  "Satellite Terrain (Esri)": esriSatellite
};

L.control.layers(baseMaps, null, { collapsed: false }).addTo(map);

// =========================================================================
// MODULE 6: Primary Reference Point (Pastrana Municipal Hall / MDRRMO)
// =========================================================================
const mdrrmoLat = 11.1326;
const mdrrmoLng = 124.8855;
const mdrrmoName = "Pastrana Municipal Hall & MDRRMO Command Center";
const NOAH_LANDSLIDE_URL = "https://noah.up.edu.ph/know-your-hazards/landslide";
const NOAH_HAZARDS_URL = "https://noah.up.edu.ph/know-your-hazards";

const commandMarker = L.marker([mdrrmoLat, mdrrmoLng]).addTo(map);
commandMarker.bindPopup(`
  <div class="popup-card">
    <div class="popup-header-tag">COMMAND HUB NOTE</div>
    <h3>${mdrrmoName}</h3>
    <p><strong>Place Name:</strong> ${mdrrmoName}</p>
    <p><strong>Approximate Distance:</strong> <span class="popup-distance">0 m (Reference Hub)</span></p>
    <p><strong>Study Area:</strong> Pastrana, Leyte</p>
    <p><strong>Role:</strong> Primary Emergency Operations &amp; Dispatch Hub</p>
    <p><strong>Coordinates:</strong> ${mdrrmoLat.toFixed(5)}° N, ${mdrrmoLng.toFixed(5)}° E</p>
    <a href="${NOAH_LANDSLIDE_URL}" target="_blank" rel="noopener noreferrer" class="popup-noah-link">
      View Pastrana on Project NOAH Landslide Map ↗
    </a>
  </div>
`, { maxWidth: 290 });

// =========================================================================
// MODULES 7 & 8: Pastrana, Leyte GeoJSON (Flood, Landslide & Evacuation Sites)
// =========================================================================
const pastranaGeoJSON = {
  type: "FeatureCollection",
  features: [
    // --- FLOOD-PRONE AREAS IN PASTRANA, LEYTE ---
    {
      type: "Feature",
      properties: {
        id: 1,
        name: "Brgy. Jones Lowland Riverbank",
        feature_type: "Flood",
        risk_level: "High",
        capacity_or_notes: "High riverine overflow susceptibility during heavy typhoon rainfall",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Verify Flood Hazard on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8920, 11.1245] }
    },
    {
      type: "Feature",
      properties: {
        id: 2,
        name: "Brgy. Tingib Creek Floodplain",
        feature_type: "Flood",
        risk_level: "High",
        capacity_or_notes: "Deep floodwater accumulation >1.2m near tributary bend",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Verify Flood Hazard on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8985, 11.1190] }
    },
    {
      type: "Feature",
      properties: {
        id: 3,
        name: "Brgy. Manaybanay Rice Basin",
        feature_type: "Flood",
        risk_level: "High",
        capacity_or_notes: "Low-lying agricultural basin prone to rapid sheet flooding",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Verify Flood Hazard on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8960, 11.1415] }
    },
    {
      type: "Feature",
      properties: {
        id: 4,
        name: "Brgy. Halaba Low-Lying Sector",
        feature_type: "Flood",
        risk_level: "Moderate",
        capacity_or_notes: "Moderate road inundation up to 0.5m during sustained rains",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Verify Flood Hazard on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8780, 11.1280] }
    },
    {
      type: "Feature",
      properties: {
        id: 5,
        name: "Poblacion District 4 Drainage Zone",
        feature_type: "Flood",
        risk_level: "Moderate",
        capacity_or_notes: "Localized street ponding due to clogged drainage outfall",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Verify Flood Hazard on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8882, 11.1305] }
    },
    {
      type: "Feature",
      properties: {
        id: 6,
        name: "Brgy. Dumarag Crossing",
        feature_type: "Flood",
        risk_level: "Low",
        capacity_or_notes: "Minor surface runoff; passable to light vehicles",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Verify Flood Hazard on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8810, 11.1370] }
    },

    // --- LANDSLIDE-PRONE AREAS IN PASTRANA, LEYTE ---
    {
      type: "Feature",
      properties: {
        id: 7,
        name: "Brgy. Yapad Upland Slope",
        feature_type: "Landslide",
        risk_level: "High",
        capacity_or_notes: "Steep weathered hillside; high rain-induced landslide risk",
        noah_url: NOAH_LANDSLIDE_URL,
        noah_label: "Verify on Project NOAH Landslide Map ↗"
      },
      geometry: { type: "Point", coordinates: [124.8645, 11.1490] }
    },
    {
      type: "Feature",
      properties: {
        id: 8,
        name: "Brgy. Lima-a Rolling Ridge",
        feature_type: "Landslide",
        risk_level: "High",
        capacity_or_notes: "Unstable soil mantle along upper barangay access road",
        noah_url: NOAH_LANDSLIDE_URL,
        noah_label: "Verify on Project NOAH Landslide Map ↗"
      },
      geometry: { type: "Point", coordinates: [124.8590, 11.1455] }
    },
    {
      type: "Feature",
      properties: {
        id: 9,
        name: "Brgy. Cacawan Hillslope",
        feature_type: "Landslide",
        risk_level: "Moderate",
        capacity_or_notes: "Moderate slope instability; monitor tension cracks during storms",
        noah_url: NOAH_LANDSLIDE_URL,
        noah_label: "Verify on Project NOAH Landslide Map ↗"
      },
      geometry: { type: "Point", coordinates: [124.8685, 11.1395] }
    },
    {
      type: "Feature",
      properties: {
        id: 10,
        name: "Brgy. Maricum Foot-Slope",
        feature_type: "Landslide",
        risk_level: "Moderate",
        capacity_or_notes: "Moderate debris-flow susceptibility near creek gully",
        noah_url: NOAH_LANDSLIDE_URL,
        noah_label: "Verify on Project NOAH Landslide Map ↗"
      },
      geometry: { type: "Point", coordinates: [124.8695, 11.1210] }
    },
    {
      type: "Feature",
      properties: {
        id: 11,
        name: "Brgy. Malitbogay Gentle Slope",
        feature_type: "Landslide",
        risk_level: "Low",
        capacity_or_notes: "Low landslide susceptibility; well-vegetated gentle terrain",
        noah_url: NOAH_LANDSLIDE_URL,
        noah_label: "Verify on Project NOAH Landslide Map ↗"
      },
      geometry: { type: "Point", coordinates: [124.8725, 11.1265] }
    },
    {
      type: "Feature",
      properties: {
        id: 12,
        name: "Brgy. Macalpi-ay Elevated Plain",
        feature_type: "Landslide",
        risk_level: "Low",
        capacity_or_notes: "Minimal slope angle; stable ground conditions",
        noah_url: NOAH_LANDSLIDE_URL,
        noah_label: "Verify on Project NOAH Landslide Map ↗"
      },
      geometry: { type: "Point", coordinates: [124.8760, 11.1155] }
    },

    // --- EVACUATION SITES IN PASTRANA, LEYTE ---
    {
      type: "Feature",
      properties: {
        id: 13,
        name: "Pastrana Central School Evacuation Center",
        feature_type: "Evacuation Center",
        risk_level: "Safe",
        capacity_or_notes: "Capacity: 500 evacuees | Elevated concrete classrooms",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Check Site Hazard Context on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8868, 11.1338] }
    },
    {
      type: "Feature",
      properties: {
        id: 14,
        name: "Pastrana Municipal Gymnasium",
        feature_type: "Evacuation Center",
        risk_level: "Safe",
        capacity_or_notes: "Capacity: 650 evacuees | Primary municipal evacuation hub with generator",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Check Site Hazard Context on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8849, 11.1322] }
    },
    {
      type: "Feature",
      properties: {
        id: 15,
        name: "Juan Villablanca Memorial High School",
        feature_type: "Evacuation Center",
        risk_level: "Safe",
        capacity_or_notes: "Capacity: 400 evacuees | Designated multi-barangay shelter",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Check Site Hazard Context on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8895, 11.1355] }
    },
    {
      type: "Feature",
      properties: {
        id: 16,
        name: "Brgy. Manaybanay Covered Court",
        feature_type: "Evacuation Center",
        risk_level: "Safe",
        capacity_or_notes: "Capacity: 220 evacuees | Elevated barangay shelter",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Check Site Hazard Context on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8935, 11.1428] }
    },
    {
      type: "Feature",
      properties: {
        id: 17,
        name: "Brgy. Halaba Multi-Purpose Hall",
        feature_type: "Evacuation Center",
        risk_level: "Safe",
        capacity_or_notes: "Capacity: 180 evacuees | Safe zone outside floodplain",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Check Site Hazard Context on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8798, 11.1292] }
    },
    {
      type: "Feature",
      properties: {
        id: 18,
        name: "Brgy. Dumarag Barangay Hall & Court",
        feature_type: "Evacuation Center",
        risk_level: "Safe",
        capacity_or_notes: "Capacity: 200 evacuees | Accessible along main highway",
        noah_url: NOAH_HAZARDS_URL,
        noah_label: "Check Site Hazard Context on Project NOAH ↗"
      },
      geometry: { type: "Point", coordinates: [124.8825, 11.1365] }
    }
  ]
};

// =========================================================================
// MODULE 11: Conditional Data Styling
// =========================================================================
function getFeatureColor(properties) {
  const type = (properties.feature_type || "").toLowerCase();
  const risk = (properties.risk_level || "").toLowerCase();

  if (type.includes("evacuation") || risk === "safe") {
    return "#2563eb";
  }

  switch (risk) {
    case "high":
      return "#dc2626";
    case "moderate":
      return "#f59e0b";
    case "low":
      return "#16a34a";
    default:
      return "#64748b";
  }
}

function stylePolygon(feature) {
  const color = getFeatureColor(feature.properties);
  return {
    fillColor: color,
    color: "#1e293b",
    weight: 2,
    opacity: 1,
    fillOpacity: 0.55
  };
}

function stylePoint(feature, latlng) {
  const color = getFeatureColor(feature.properties);
  const type = (feature.properties.feature_type || "").toLowerCase();
  const isEvac = type.includes("evacuation");
  const isLandslide = type.includes("landslide");

  return L.circleMarker(latlng, {
    radius: isEvac ? 10 : 8,
    fillColor: color,
    color: isEvac ? "#ffffff" : "#1e293b",
    weight: isEvac ? 3 : 2,
    dashArray: isLandslide ? "4, 3" : null,
    opacity: 1,
    fillOpacity: 0.92
  });
}

// =========================================================================
// APPROXIMATE DISTANCE HELPER (Relative to MDRRMO Command Center)
// =========================================================================
function formatDistanceFromCommandCenter(targetLatLng) {
  const commandLatLng = L.latLng(mdrrmoLat, mdrrmoLng);
  const meters = commandLatLng.distanceTo(targetLatLng);

  if (Number.isNaN(meters)) {
    return "Distance unavailable";
  }
  if (meters < 50) {
    return "At MDRRMO Command Hub (~0.00 km)";
  }
  if (meters < 1000) {
    return `~${Math.round(meters)} m from MDRRMO Hub`;
  }
  return `~${(meters / 1000).toFixed(2)} km from MDRRMO Hub`;
}

// =========================================================================
// MODULE 10: Clickable Popups & Project NOAH Link Binding
// =========================================================================
let activeGeoJsonLayer = null;
const searchableFeatures = [];

function getNoahLinkForFeature(props) {
  if (props.noah_url) {
    return {
      url: props.noah_url,
      label: props.noah_label || "Verify on Project NOAH ↗"
    };
  }
  const type = (props.feature_type || "").toLowerCase();
  if (type.includes("landslide")) {
    return { url: NOAH_LANDSLIDE_URL, label: "Verify on Project NOAH Landslide Map ↗" };
  }
  return { url: NOAH_HAZARDS_URL, label: "Verify on Project NOAH ↗" };
}

function bindFeaturePopup(feature, layer) {
  const props = feature.properties || {};

  const name = props.name || "Unnamed Location";
  const featureType = props.feature_type || "Unspecified Feature";
  const riskLevel = props.risk_level || "Not Assessed";
  const notes = props.capacity_or_notes || "No additional remarks.";
  const badgeColor = getFeatureColor(props);
  const noahLink = getNoahLinkForFeature(props);

  let coordText = "N/A";
  let approxDistance = "N/A";

  if (feature.geometry && feature.geometry.type === "Point") {
    const [lng, lat] = feature.geometry.coordinates;
    const pointLatLng = L.latLng(lat, lng);
    coordText = `${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E`;
    approxDistance = formatDistanceFromCommandCenter(pointLatLng);
  } else if (layer.getBounds) {
    const center = layer.getBounds().getCenter();
    coordText = `${center.lat.toFixed(5)}° N, ${center.lng.toFixed(5)}° E (Centroid)`;
    approxDistance = formatDistanceFromCommandCenter(center);
  }

  const isEvac = featureType.toLowerCase().includes("evacuation");

  const popupHTML = `
    <div class="popup-card">
      <div class="popup-header-tag">${isEvac ? "EVACUATION SITE NOTE" : "HAZARD POINT NOTE"}</div>
      <h3>${name}</h3>
      <p><strong>Place Name:</strong> ${name}</p>
      <p><strong>Approximate Distance:</strong> <span class="popup-distance">${approxDistance}</span></p>
      <p><strong>Category:</strong> ${featureType}</p>
      <p><strong>Risk Status:</strong>
        <span class="badge" style="background-color: ${badgeColor};">${riskLevel}</span>
      </p>
      <p><strong>Coordinates:</strong> ${coordText}</p>
      <p><strong>${isEvac ? "Shelter Capacity &amp; Details:" : "Hazard Remarks:"}</strong> ${notes}</p>
      <a href="${noahLink.url}" target="_blank" rel="noopener noreferrer" class="popup-noah-link">
        ${noahLink.label}
      </a>
    </div>
  `;

  layer.bindPopup(popupHTML, { maxWidth: 290 });

  searchableFeatures.push({
    name: name,
    type: featureType,
    risk: riskLevel,
    notes: notes,
    noahUrl: noahLink.url,
    layer: layer
  });
}

// =========================================================================
// MODULE 9 & INTERACTIVE FILTERING: Render & Filter Pastrana Layer
// =========================================================================
function updateCategoryCounts() {
  const features = pastranaGeoJSON.features;
  const evacCount = features.filter(f => (f.properties.feature_type || "").toLowerCase().includes("evacuation")).length;
  const floodCount = features.filter(f => (f.properties.feature_type || "").toLowerCase().includes("flood")).length;
  const landslideCount = features.filter(f => (f.properties.feature_type || "").toLowerCase().includes("landslide")).length;

  document.getElementById("count-all").textContent = features.length;
  document.getElementById("count-evac").textContent = evacCount;
  document.getElementById("count-flood").textContent = floodCount;
  document.getElementById("count-landslide").textContent = landslideCount;
}

function renderFilteredLayer(filterCategory = "all") {
  if (activeGeoJsonLayer) {
    map.removeLayer(activeGeoJsonLayer);
  }
  searchableFeatures.length = 0;

  searchableFeatures.push({
    name: mdrrmoName,
    type: "Command Hub",
    risk: "Reference",
    notes: "Pastrana Municipal Hall, Pastrana, Leyte",
    noahUrl: NOAH_LANDSLIDE_URL,
    layer: commandMarker
  });

  activeGeoJsonLayer = L.geoJSON(pastranaGeoJSON, {
    filter: function (feature) {
      if (filterCategory === "all") return true;
      const type = (feature.properties.feature_type || "").toLowerCase();
      return type.includes(filterCategory);
    },
    style: stylePolygon,
    pointToLayer: stylePoint,
    onEachFeature: bindFeaturePopup
  }).addTo(map);

  if (activeGeoJsonLayer.getLayers().length > 0) {
    map.fitBounds(activeGeoJsonLayer.getBounds(), { padding: [40, 40] });
  }
}

updateCategoryCounts();
renderFilteredLayer("all");

// =========================================================================
// CLICKABLE FILTER BUTTONS
// =========================================================================
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");

    document.getElementById("place-search").value = "";
    document.getElementById("search-results").innerHTML = "";

    const selectedFilter = this.getAttribute("data-filter");
    renderFilteredLayer(selectedFilter);
  });
});

// =========================================================================
// INTERACTIVE SEARCH BAR (Pastrana, Leyte Study Area)
// =========================================================================
const searchInput = document.getElementById("place-search");
const searchResultsList = document.getElementById("search-results");
const clearSearchBtn = document.getElementById("clear-search");

function zoomToFeature(item) {
  const targetLayer = item.layer;
  if (targetLayer.getLatLng) {
    map.setView(targetLayer.getLatLng(), 16);
  } else if (targetLayer.getBounds) {
    map.fitBounds(targetLayer.getBounds(), { maxZoom: 16 });
  }
  targetLayer.openPopup();
}

searchInput.addEventListener("input", function () {
  const query = this.value.trim().toLowerCase();
  searchResultsList.innerHTML = "";

  if (!query) return;

  const activeFilterBtn = document.querySelector(".filter-btn.active");
  if (activeFilterBtn && activeFilterBtn.getAttribute("data-filter") !== "all") {
    filterButtons.forEach((b) => b.classList.remove("active"));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add("active");
    renderFilteredLayer("all");
  }

  const matches = searchableFeatures.filter((item) =>
    item.name.toLowerCase().includes(query) ||
    item.type.toLowerCase().includes(query) ||
    item.risk.toLowerCase().includes(query) ||
    item.notes.toLowerCase().includes(query)
  );

  if (matches.length === 0) {
    searchResultsList.innerHTML = `<li>No matching places found in Pastrana, Leyte.</li>`;
    return;
  }

  matches.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.name}</span>
      <span class="search-tag">${item.type}</span>
    `;
    li.addEventListener("click", () => {
      zoomToFeature(item);
    });
    searchResultsList.appendChild(li);
  });
});

clearSearchBtn.addEventListener("click", function () {
  searchInput.value = "";
  searchResultsList.innerHTML = "";
  map.closePopup();
  if (activeGeoJsonLayer && activeGeoJsonLayer.getLayers().length > 0) {
    map.fitBounds(activeGeoJsonLayer.getBounds(), { padding: [40, 40] });
  }
});

// =========================================================================
// FLOATING ON-MAP LEGEND CONTROL (Bottom-Right of Map)
// =========================================================================
const mapLegend = L.control({ position: "bottomright" });

mapLegend.onAdd = function () {
  const div = L.DomUtil.create("div", "map-legend");

  div.innerHTML = `
    <h4>Pastrana DRRM Legend</h4>
    <div class="legend-section-title">Risk Level</div>
    <div class="map-legend-item"><span class="swatch circle high-risk"></span> High Risk</div>
    <div class="map-legend-item"><span class="swatch circle mod-risk"></span> Moderate Risk</div>
    <div class="map-legend-item"><span class="swatch circle low-risk"></span> Low Risk</div>

    <div class="legend-section-title">Facilities &amp; Symbols</div>
    <div class="map-legend-item"><span class="swatch square evac-safe"></span> Evacuation Site</div>
    <div class="map-legend-item"><span class="swatch circle-dashed high-risk"></span> Landslide Area</div>
    <div class="map-legend-item"><span class="swatch pin cmd-center"></span> MDRRMO Hub</div>
  `;

  L.DomEvent.disableClickPropagation(div);
  return div;
};

mapLegend.addTo(map);
