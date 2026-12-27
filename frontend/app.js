
const API_URL = "https://azure-computer-store-api-fzbphkfedjgpcvdn.westus3-01.azurewebsites.net/api/getComputer";

async function searchComputers() {
    const query = document.getElementById("searchInput").value.toLowerCase().trim();
    const container = document.getElementById("computers");

    container.innerHTML = "<p class='loading'>Loading computers...</p>";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        const filtered = data.filter(computer =>
            computer.name?.toLowerCase().includes(query)
        );

        container.innerHTML = "";

        if (filtered.length === 0) {
            container.innerHTML = "<p class='empty-state'>No computers found</p>";
            return;
        }

        filtered.forEach(computer => {
            const div = document.createElement("div");
            div.className = "computer-card";
            div.textContent = computer.name;
            container.appendChild(div);
        });

    } catch (error) {
        console.error("Error loading computers:", error);
        container.innerHTML =
            "<p class='empty-state'>Error loading computers</p>";
    }
}
