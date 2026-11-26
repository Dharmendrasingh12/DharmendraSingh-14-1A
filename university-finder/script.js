
const searchForm = document.getElementById("search-form");
const countryInput = document.getElementById("country-input");
const searchButton = document.getElementById("search-button");
const universityList = document.getElementById("university-list");
const statusMessage = document.getElementById("status");
const resultsInfo = document.getElementById("results-info");

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const country = countryInput.value.trim();

    if (country === "") {
        statusMessage.textContent = "Please enter a country name.";
        return;
    }

    getUniversities(country);
});

async function getUniversities(country) {
    universityList.innerHTML = "";
    resultsInfo.textContent = "";
    statusMessage.textContent = "🔍 Loading universities...";
    searchButton.disabled = true;

    try {
        const url =
            "https://universities.hipolabs.com/search?country=" +
            encodeURIComponent(country);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to fetch university data.");
        }

        const universities = await response.json();

        if (universities.length === 0) {
            statusMessage.textContent =
                "No universities found. Please check the country name.";

            return;
        }

        statusMessage.textContent = "";

        resultsInfo.textContent =
            `${universities.length} universities found in ${country}`;

        displayUniversities(universities);

    } catch (error) {
        statusMessage.textContent =
            "Something went wrong. Please check your internet connection.";

        console.error(error);

    } finally {
        searchButton.disabled = false;
    }
}

function displayUniversities(universities) {
    universityList.innerHTML = "";

    universities.forEach(function (university) {
        const card = document.createElement("div");
        card.className = "university-card";

        // University name
        const name = document.createElement("h2");
        name.textContent = university.name;

        // State or province
        const state = document.createElement("p");
        state.textContent =
            "📍 State / Province: " +
            (university["state-province"] || "Not available");

        // Website
        const websiteLabel = document.createElement("p");
        websiteLabel.textContent = "🌐 Official Website:";

        const website = document.createElement("a");

        const websiteUrl = university.web_pages?.[0];

        if (websiteUrl) {
            website.href = websiteUrl;
            website.textContent = websiteUrl;
            website.target = "_blank";
            website.rel = "noopener noreferrer";
        } else {
            website.textContent = "Website not available";
        }

        card.appendChild(name);
        card.appendChild(state);
        card.appendChild(websiteLabel);
        card.appendChild(website);

        universityList.appendChild(card);
    });
}
