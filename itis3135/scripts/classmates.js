"use strict";

// Introduction form API address
const apiUrl = "https://intro-form.tommyhost.ing/";

// Stores all classmates and the currently selected channel
let classmates = [];
let currentChannel = 0;

// References to television elements
const tvImage = document.getElementById("tv-image");
const tvChannel = document.getElementById("tv-channel");
const tvName = document.getElementById("tv-name");
const tvMascot = document.getElementById("tv-mascot");
const tvQuote = document.getElementById("tv-quote");
const tvQuoteText = document.getElementById("tv-quote-text");
const tvQuoteAuthor = document.getElementById("tv-quote-author");
const tvScreenStatus = document.getElementById("tv-screen-status");

// References to channel directory elements
const directory = document.getElementById("channel-directory");
const search = document.getElementById("channel-search");
const channelStatus = document.getElementById("channel-status");

// References to television controls
const previousButton = document.getElementById("tv-previous");
const nextButton = document.getElementById("tv-next");
const randomButton = document.getElementById("tv-random");

// Safely retrieves text from an API field
function getText(value) {
    return typeof value === "string" ? value.trim() : "";
}

// Formats channel numbers with leading zeros
function formatChannel(index) {
    return String(index + 1).padStart(2, "0");
}

// Checks whether an image uses the expected API image format
function validImage(image) {
    return /^data:image\/(?:jpeg|jpg|png|gif|webp);base64,/i.test(image);
}

// Displays the selected classmate on the television
function tuneChannel(index) {
    if (classmates.length === 0) {
        return;
    }

    // Allows channels to wrap around in either direction
    currentChannel =
        (index + classmates.length) % classmates.length;

    const person = classmates[currentChannel];

    tvChannel.textContent = "CH " + formatChannel(currentChannel);
    tvName.textContent = person.name;
    tvMascot.textContent = person.mascot || "Mascot not provided";

    // Displays the classmate's photograph
    tvImage.hidden = true;
    tvImage.src = "images/spikey2.png";
    tvScreenStatus.hidden = false;

    if (validImage(person.image)) {
        tvImage.alt = "Photo of " + person.name;
        tvImage.src = person.image;
        tvImage.hidden = false;
        tvScreenStatus.hidden = true;
    } else {
        tvScreenStatus.textContent = "No Image Available";
    }

    // Displays the classmate's favorite quote
    tvQuote.hidden = !person.quote;

    tvQuoteText.textContent = person.quote
        ? "“" + person.quote + "”"
        : "";

    tvQuoteAuthor.textContent = person.quoteAuthor
        ? "— " + person.quoteAuthor
        : "";

    // Highlights the currently selected directory card
    document.querySelectorAll(".channel-card").forEach((card) => {
        const selected = Number(card.dataset.channel) === currentChannel;

        card.classList.toggle("active-channel", selected);
        card.setAttribute("aria-pressed", String(selected));
    });
}

// Handles missing or unreadable television images
tvImage.addEventListener("error", () => {
    tvImage.hidden = true;
    tvScreenStatus.hidden = false;
    tvScreenStatus.textContent = "No Image Available";
});

// Generates an individual channel directory card
function createChannelCard(person, index) {
    const card = document.createElement("button");

    card.type = "button";
    card.className = "channel-card";
    card.dataset.channel = index;
    card.setAttribute("aria-pressed", String(index === currentChannel));

    if (index === currentChannel) {
        card.classList.add("active-channel");
    }

    // Channel number
    const number = document.createElement("span");
    number.className = "channel-number";
    number.textContent = "CH " + formatChannel(index);

    // Photograph container
    const photo = document.createElement("span");
    photo.className = "channel-photo";

    const fallback = document.createElement("span");
    fallback.textContent = "No Image Available";

    photo.append(fallback);

    if (validImage(person.image)) {
        const image = document.createElement("img");

        image.alt = "Photo of " + person.name;
        image.loading = "lazy";

        image.addEventListener("error", () => {
            image.remove();
            fallback.hidden = false;
        });

        fallback.hidden = true;
        image.src = person.image;
        photo.append(image);
    }

    // Classmate name
    const name = document.createElement("strong");
    name.className = "channel-name";
    name.textContent = person.name;

    // Classmate mascot
    const mascot = document.createElement("span");
    mascot.className = "channel-mascot";
    mascot.textContent = person.mascot || "Mascot not provided";

    card.append(number, photo, name, mascot);

    // Tunes the television when a directory card is selected
    card.addEventListener("click", () => {
        tuneChannel(index);

        document.querySelector(".tv-section").scrollIntoView({
            block: "start"
        });
    });

    return card;
}

// Displays every classmate and handles search filtering
function renderDirectory() {
    const query = search.value.trim().toLowerCase();
    let visibleChannels = 0;

    directory.replaceChildren();

    classmates.forEach((person, index) => {
        const searchableText =
            (person.name + " " + person.mascot).toLowerCase();

        if (searchableText.includes(query)) {
            directory.append(createChannelCard(person, index));
            visibleChannels++;
        }
    });

    channelStatus.textContent =
        "Showing " + visibleChannels + " of " +
        classmates.length + " available channels.";

    if (visibleChannels === 0) {
        channelStatus.textContent = "No matching channels found.";
    }
}

// Retrieves live introduction data from the server
async function loadClassmates() {
    try {
        console.log("Connecting to classmate API...");

        const response = await fetch(apiUrl);

        console.log("API response status:", response.status);

        if (!response.ok) {
            throw new Error(
                "Introduction data unavailable: " + response.status
            );
        }

        const allIntroductions = await response.json();

        if (!allIntroductions ||
            typeof allIntroductions !== "object" ||
            Array.isArray(allIntroductions)) {
            throw new Error("Invalid introduction data");
        }

        console.log(
            "API records received:",
            Object.keys(allIntroductions).length
        );

        // Converts API submissions into usable classmate records
        classmates = Object.entries(allIntroductions)
            .filter(([, record]) => {
                return record &&
                    record.introductionData &&
                    typeof record.introductionData === "object";
            })
            .map(([username, record]) => {
                const data = record.introductionData;

                return {
                    name: [
                        getText(data.firstName),
                        getText(data.lastName)
                    ].filter(Boolean).join(" ") || username,

                    mascot: [
                        getText(data.adjectives),
                        getText(data.animal)
                    ].filter(Boolean).join(" "),

                    image: getText(data.img),

                    quote: getText(data.quote)
                        .replace(/^["“”]+|["“”]+$/g, ""),

                    quoteAuthor: getText(data.quoteAuthor)
                };
            });

        // Organizes channels alphabetically
        classmates.sort((a, b) => a.name.localeCompare(b.name));

        console.log("Classmates successfully processed:", classmates.length);

        if (classmates.length === 0) {
            channelStatus.textContent =
                "No channels are currently available.";

            tvName.textContent = "No Classmates Available";
            tvScreenStatus.textContent = "No Signal";
            return;
        }

        // Enables the television controls
        previousButton.disabled = false;
        nextButton.disabled = false;
        randomButton.disabled = false;

        // Displays the first channel and complete directory
        tuneChannel(0);
        renderDirectory();

    } catch (error) {
        // Temporarily displays errors for troubleshooting
        console.error("Classmate API error:", error);

        channelStatus.textContent =
            "Unable to load classmates. Please refresh the page.";

        tvName.textContent = "Broadcast Unavailable";
        tvScreenStatus.textContent = "No Signal";
    }
}

// Previous channel control
previousButton.addEventListener("click", () => {
    tuneChannel(currentChannel - 1);
});

// Next channel control
nextButton.addEventListener("click", () => {
    tuneChannel(currentChannel + 1);
});

// Random channel control
randomButton.addEventListener("click", () => {
    if (classmates.length > 1) {
        const offset =
            1 + Math.floor(Math.random() * (classmates.length - 1));

        tuneChannel(currentChannel + offset);
    }
});

// Updates the directory whenever the search input changes
search.addEventListener("input", renderDirectory);

// Loads the API data when the page opens
loadClassmates();