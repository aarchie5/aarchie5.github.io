// Service area checker
// Developed with assistance from ChatGPT

// Retrieve the service area elements
const citySelection = document.getElementById("city");
const serviceResult = document.getElementById("service-result");

// Define the primary and extended service areas
const primaryAreas = [
    "Charlotte",
    "Matthews",
    "Mint Hill",
    "Pineville"
];

const extendedAreas = [
    "Concord",
    "Huntersville",
    "Gastonia",
    "Fort Mill"
];

// Determine service availability based on the selected city
function checkServiceArea() {
    const city = citySelection.value;

    if (city === "") {
        serviceResult.textContent =
            "Select a city to check availability.";
    } else if (primaryAreas.includes(city)) {
        serviceResult.textContent =
            "Great news! Standard rental services are available in " + city + ".";
    } else if (extendedAreas.includes(city)) {
        serviceResult.textContent =
            "Extended rental services are available in " + city +
            ". Additional transportation fees may apply.";
    } else {
    serviceResult.textContent =
        "Located outside our regular service areas? Please contact us via email with your location and rental needs. A member of our team will reach out with further information regarding availability and special accommodations.";
    }
}

// Update the result whenever a different city is selected
citySelection.addEventListener("change", checkServiceArea);

// Display the initial service area message
checkServiceArea();