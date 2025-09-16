// ------------------ SEARCH ------------------
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return alert("Please enter something to search!");

  fetch(`/search?query=${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(data => {
      const results = data.results || [];
      let output = "";

      if (results.length === 0) {
        output = "<p>No results found.</p>";
      } else {
        output = "<ul>";
        results.forEach(r => {
          if (r.building) {
            output += `<li>${r.name} - ${r.building} (Floor: ${r.floor})</li>`;
          } else {
            output += `<li>${r.name} - Location: ${r.location}</li>`;
          }
        });
        output += "</ul>";
      }

      document.querySelector(".welcome").innerHTML = `
        <h2>Search Results for "${query}"</h2>
        ${output}
      `;
    })
    .catch(err => console.error("Search error:", err));
});

// ------------------ LOAD CAMPUS MAP ------------------
function loadCampusMap() {
  fetch("/map")
    .then(res => res.json())
    .then(data => {
      if (!data || data.error) {
        console.error("Map data not found.");
        return;
      }

      // Rooms list
      const roomsList = document.getElementById("roomsList");
      roomsList.innerHTML = "";
      for (const building in data.buildings) {
        for (const floor in data.buildings[building]) {
          data.buildings[building][floor].forEach(room => {
            const li = document.createElement("li");
            li.textContent = `${room} (${building}, Floor ${floor})`;
            roomsList.appendChild(li);
          });
        }
      }

      // Buildings list
      const buildingsList = document.getElementById("buildingsList");
      buildingsList.innerHTML = "";
      Object.keys(data.buildings).forEach(b => {
        const li = document.createElement("li");
        li.textContent = b;
        buildingsList.appendChild(li);
      });

      // Cafeteria
      document.getElementById("cafeteriaContent").textContent =
        `${data.cafeteria.name} - ${data.cafeteria.location}`;

      // Library
      document.getElementById("libraryContent").textContent =
        `${data.library.name} - ${data.library.location}`;
    })
    .catch(err => console.error("Map load error:", err));
}

// ------------------ FILTER ROOMS ------------------
document.getElementById("roomFilter").addEventListener("input", function () {
  const filter = this.value.toLowerCase();
  const rooms = document.querySelectorAll("#roomsList li");

  rooms.forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(filter)
      ? ""
      : "none";
  });
});

// ------------------ FEATURE BUTTONS ------------------
document.getElementById("findClassrooms").addEventListener("click", () => {
  document.getElementById("roomFilter").focus();
});

document.getElementById("exploreBuildings").addEventListener("click", () => {
  window.scrollTo({ top: document.getElementById("buildingsList").offsetTop, behavior: "smooth" });
});

document.getElementById("locateCafeteria").addEventListener("click", () => {
  window.scrollTo({ top: document.getElementById("cafeteriaContent").offsetTop, behavior: "smooth" });
});

document.getElementById("visitLibrary").addEventListener("click", () => {
  window.scrollTo({ top: document.getElementById("libraryContent").offsetTop, behavior: "smooth" });
});

// ------------------ INIT ------------------
document.addEventListener("DOMContentLoaded", loadCampusMap);
