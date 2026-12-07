// Random anteater specialist assignment
// Developed with assistance from ChatGPT

// Store employee credentials and personal descriptions
const specialists = [
    {
        name: "Arthur",
        age: "8 years",
        employment: "5 years",
        specialization: "Residential Pest Control",
        description: "Arthur is a dependable specialist with an appetite for household ant colonies."
    },
    {
        name: "Chomper",
        age: "12 years",
        employment: "9 years",
        specialization: "Commercial Infestations",
        description: "Our most experienced employee believes no infestation is too large."
    },
    {
        name: "Snickers",
        age: "6 years",
        employment: "3 years",
        specialization: "Extended Rental Services",
        description: "Snickers is known for exceptional endurance and never skipping a meal."
    },
    {
        name: "Scooter",
        age: "4 years",
        employment: "1 year",
        specialization: "Outdoor Pest Control",
        description: "Our youngest specialist brings enthusiasm and energy to every outdoor assignment."
    },
    {
        name: "Munch",
        age: "10 years",
        employment: "7 years",
        specialization: "Severe Ant Infestations",
        description: "Munch specializes in stubborn ant colonies that require extra attention and persistence."
    }
];

// Retrieve the employee profile elements
const specialistName = document.getElementById("specialist-name");
const specialistAge = document.getElementById("specialist-age");
const specialistEmployment = document.getElementById("specialist-employment");
const specialistSpecialization = document.getElementById("specialist-specialization");
const specialistDescription = document.getElementById("specialist-description");
const specialistButton = document.getElementById("specialist-button");

// Prevent consecutive duplicate assignments
let previousIndex = -1;

// Randomly select a specialist and display their credentials
function assignSpecialist() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * specialists.length);
    } while (randomIndex === previousIndex);

    const specialist = specialists[randomIndex];

    // Update the employee profile dynamically
    specialistName.textContent = specialist.name;
    specialistAge.textContent = specialist.age;
    specialistEmployment.textContent = specialist.employment;
    specialistSpecialization.textContent = specialist.specialization;
    specialistDescription.textContent = specialist.description;

    previousIndex = randomIndex;
}

// Generate a new employee profile when the button is clicked
specialistButton.addEventListener("click", assignSpecialist);