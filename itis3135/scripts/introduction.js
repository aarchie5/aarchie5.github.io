// Reference the form and picture elements
const form = document.getElementById("intro-form");
const pictureInput = document.getElementById("picture");
const picturePreview = document.getElementById("picture-preview");
const pictureAlt = document.getElementById("picture-alt");

// Store the default image
const defaultImage = "images/profile.jpeg";
let imageUrl = defaultImage;

// Load and preview the selected image
function loadImage() {
    const image = pictureInput.files[0];

    // Release the previous temporary image URL
    if (imageUrl.startsWith("blob:")) {
        URL.revokeObjectURL(imageUrl);
    }

    if (image) {
        imageUrl = URL.createObjectURL(image);
    } else {
        imageUrl = defaultImage;
    }

    picturePreview.src = imageUrl;
    picturePreview.alt = pictureAlt.value;
}

// Load the image whenever a new file is selected
pictureInput.addEventListener("change", loadImage);

// Update the alternative text when edited
pictureAlt.addEventListener("input", function () {
    picturePreview.alt = pictureAlt.value;
});
// Reference the course container and Add Course button
const coursesContainer = document.getElementById("courses");
const addCourseButton = document.getElementById("add-course");

// Store the original courses for the Reset button
const originalCourses = coursesContainer.innerHTML;

// Update course numbering after adding or deleting a course
function updateCourseNumbers() {
    const courses = coursesContainer.querySelectorAll(".course");

    courses.forEach(function (course, index) {
        course.querySelector("legend").textContent = "Course " + (index + 1);
    });
}

// Add a new course with empty fields
function addCourse() {
    const newCourse = document.createElement("fieldset");
    newCourse.className = "course";

    newCourse.innerHTML = `
        <legend>New Course</legend>

        <label>Department:
            <input type="text" name="department"
                placeholder="ITIS" required>
        </label>

        <label>Course Number:
            <input type="text" name="courseNumber"
                placeholder="3200" required>
        </label>

        <label>Course Name:
            <input type="text" name="courseTitle"
                placeholder="Course Name" required>
        </label>

        <label>Reason for Taking:
            <textarea name="reasonForTaking"
                placeholder="Why are you taking this course?" required></textarea>
        </label>

        <button type="button" class="delete-course">Delete Course</button>
    `;

    coursesContainer.appendChild(newCourse);
    updateCourseNumbers();
    }

    // Add a course when the button is clicked
    addCourseButton.addEventListener("click", addCourse);

    // Delete the selected course
    coursesContainer.addEventListener("click", function (event) {
        if (event.target.classList.contains("delete-course")) {
            event.target.closest(".course").remove();
            updateCourseNumbers();
        }
    });
    // Reference the Clear button
    const clearButton = document.getElementById("clear-form");

    // Restore the original form values and courses
    form.addEventListener("reset", function () {
    coursesContainer.innerHTML = originalCourses;

    // Restore the original image after the form resets
    setTimeout(function () {
        loadImage();
        updateCourseNumbers();
    }, 0);
});

// Clear all form fields
function clearForm() {
    const fields = form.querySelectorAll("input, textarea");

    fields.forEach(function (field) {
        field.value = "";
    });

    loadImage();
}

// Clear the form when the Clear button is clicked
clearButton.addEventListener("click", clearForm);
// Collect all information entered into the form
function getFormData() {
    const formData = new FormData(form);

    // Retrieve individual field values
    function getValue(name) {
        return formData.get(name).trim();
    }

    // Collect information from each course
    const courses = Array.from(
        coursesContainer.querySelectorAll(".course")
    ).map(function (course) {
        return {
            department: course.querySelector('[name="department"]').value.trim(),
            courseNumber: course.querySelector('[name="courseNumber"]').value.trim(),
            courseTitle: course.querySelector('[name="courseTitle"]').value.trim(),
            reasonForTaking: course.querySelector('[name="reasonForTaking"]').value.trim()
        };
    });

    // Organize information using the required data model
    return {
        firstName: getValue("firstName"),
        middleName: getValue("middleName"),
        nickname: getValue("nickname"),
        lastName: getValue("lastName"),
        acknowledgment: getValue("acknowledgment"),
        acknowledgmentDate: getValue("acknowledgmentDate"),
        prettyNameDivider: getValue("prettyNameDivider"),
        adjectives: getValue("adjectives"),
        animal: getValue("animal"),
        img: imageUrl,
        pictureAlt: getValue("pictureAlt"),
        caption: getValue("caption"),

        personalInfo: {
            statement: getValue("statement"),
            personalBackground: getValue("personalBackground"),
            professionalBackground: getValue("professionalBackground"),
            academicBackground: getValue("academicBackground"),
            subjectBackground: getValue("subjectBackground"),
            primaryWorkComputer: getValue("primaryWorkComputer"),
            primaryWorkLocation: getValue("primaryWorkLocation"),
            alternateComputerLocation: getValue("alternateComputerLocation")
        },

        courses: courses,

        quote: getValue("quote"),
        quoteAuthor: getValue("quoteAuthor"),
        funnyItem: getValue("funnyItem"),
        somethingToShare: getValue("somethingToShare"),

        footerLinks: [
            { label: "CLT Web", url: getValue("cltWeb") },
            { label: "GitHub.io", url: getValue("githubIo") },
            { label: "GitHub", url: getValue("github") },
            { label: "freeCodeCamp", url: getValue("freeCodeCamp") },
            { label: "Codecademy", url: getValue("codecademy") },
            { label: "LinkedIn", url: getValue("linkedin") }
        ]
    };
}
// Reference the introduction output and form heading
const introResult = document.getElementById("intro-result");
const formHeading = document.querySelector("main > h3");

// Create an element containing text
function createElement(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
}

// Create a list item with a bold label
function createListItem(label, text) {
    const item = document.createElement("li");

    item.appendChild(createElement("strong", label));
    item.appendChild(document.createTextNode(" " + text));

    return item;
}
// Generate the introduction page
function generateIntroduction(data, codeOnly = false) {
    introResult.replaceChildren();

    // Acknowledgment statement
    const initials = (
        data.firstName.charAt(0) +
        data.lastName.charAt(0)
    ).toUpperCase();

    introResult.appendChild(createElement(
        "p",
        data.acknowledgment + " -" + initials + " " +
        data.acknowledgmentDate
    ));

    // Display name and mascot
    const fullName = [
        data.firstName,
        data.middleName,
        data.nickname ? '"' + data.nickname + '"' : "",
        data.lastName
    ].filter(Boolean).join(" ");

    const displayName = createElement(
        "h6",
        fullName + " " + data.prettyNameDivider + " " +
        data.adjectives + " " + data.animal
    );

    displayName.className = "display-name";
    introResult.appendChild(displayName);

    // Personal statement
    introResult.appendChild(
        createElement("p", data.personalInfo.statement)
    );

    // Photograph and caption
    const figure = document.createElement("figure");
    const image = document.createElement("img");

    image.src = data.img;
    image.alt = data.pictureAlt;

    figure.appendChild(image);
    figure.appendChild(
        createElement("figcaption", '"' + data.caption + '"')
    );

    introResult.appendChild(figure);

    // Background information
    const list = document.createElement("ul");

    list.appendChild(createListItem(
        "Personal Background:",
        data.personalInfo.personalBackground
    ));

    list.appendChild(createListItem(
        "Professional Background:",
        data.personalInfo.professionalBackground
    ));

    list.appendChild(createListItem(
        "Academic Background:",
        data.personalInfo.academicBackground
    ));

    list.appendChild(createListItem(
        "Background in this Subject:",
        data.personalInfo.subjectBackground
    ));

    list.appendChild(createListItem(
        "Primary Work Computer:",
        data.personalInfo.primaryWorkComputer
    ));

    list.appendChild(createListItem(
        "Primary Work Location:",
        data.personalInfo.primaryWorkLocation
    ));

    list.appendChild(createListItem(
        "Alternate Computer & Location:",
        data.personalInfo.alternateComputerLocation
    ));

    // Generate the course list
    const courseItem = document.createElement("li");

    courseItem.appendChild(
        createElement("strong", "Courses I’m Taking, & Why:")
    );

    const courseList = document.createElement("ol");

    data.courses.forEach(function (course) {
    const courseCode = course.department + course.courseNumber;
    const courseName = courseCode + " - " + course.courseTitle;

    const item = createListItem(
        courseName + ":",
        course.reasonForTaking
    );

    // Link ITIS3135 to the course contract
    if (courseCode.toUpperCase() === "ITIS3135") {
        const link = createElement("a", courseName);
        link.href = "contract.html";

        const strong = item.querySelector("strong");
        strong.replaceChildren(link, document.createTextNode(":"));
    }

    courseList.appendChild(item);
    });

    courseItem.appendChild(courseList);
    list.appendChild(courseItem);

    // Display optional information only when provided
    if (data.funnyItem) {
        list.appendChild(createListItem(
            "Funny/Interesting item to remember me by:",
            data.funnyItem
        ));
    }

    if (data.somethingToShare) {
        list.appendChild(createListItem(
            "I’d also like to share:",
            data.somethingToShare
        ));
    }

    introResult.appendChild(list);

    // Favorite quote and author
    const quote = createElement(
        "blockquote",
        "“" + data.quote + "” "
    );

    quote.appendChild(
        createElement("cite", "-" + data.quoteAuthor)
    );

    introResult.appendChild(quote);
    // Return the generated HTML without hiding the form
    if (codeOnly) {
        const html = introResult.innerHTML;
        introResult.replaceChildren();
        return html;
    }

        // Update the footer with the submitted links
    const footerLinks = document.querySelectorAll(".alt-footer a");

    data.footerLinks.forEach(function (submittedLink) {
        footerLinks.forEach(function (footerLink) {
            if (footerLink.textContent.trim() === submittedLink.label) {
                const url = new URL(submittedLink.url);

                if (url.protocol === "https:" || url.protocol === "http:") {
                    footerLink.href = url.href;
                }
            }
        });
    });

    // Add a link to restart the introduction form
    const resetParagraph = document.createElement("p");
    const resetLink = createElement("a", "Reset and Create Another Introduction");

    resetLink.href = "introduction_form.html";

    resetParagraph.appendChild(resetLink);
    introResult.appendChild(resetParagraph);

        // Hide the form and display the introduction
        form.hidden = true;
        formHeading.hidden = true;
        introResult.hidden = false;

        window.scrollTo(0, 0);
    }

// Handle form submission
form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    const data = getFormData();
    generateIntroduction(data);
});
// Reference the generated code container
const generationResult = document.getElementById("generation-result");
const generatedCode = document.getElementById("generated-code");

// Display generated source code
function displayGeneratedCode(code) {
    generatedCode.value = code;
    generationResult.hidden = false;
}

// Generate formatted JSON from the form data
function generateJSON() {
    const data = getFormData();
    const json = JSON.stringify(data, null, 4);

    displayGeneratedCode(json);
}

// Generate JSON when the button is clicked
document.getElementById("generate-json").addEventListener(
    "click", generateJSON
);
// Escape special characters for valid XML
function escapeXML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

// Convert the introduction data into formatted XML
function convertToXML(data, tag, level = 0) {
    const indent = "    ".repeat(level);

    if (Array.isArray(data)) {
        const itemTag = tag === "courses" ? "course" : "link";

        const items = data.map(function (item) {
            return convertToXML(item, itemTag, level + 1);
        }).join("\n");

        return `${indent}<${tag}>\n${items}\n${indent}</${tag}>`;
    }

    if (typeof data === "object" && data !== null) {
        const items = Object.entries(data).map(function ([key, value]) {
            return convertToXML(value, key, level + 1);
        }).join("\n");

        return `${indent}<${tag}>\n${items}\n${indent}</${tag}>`;
    }

    return `${indent}<${tag}>${escapeXML(data)}</${tag}>`;
}

// Generate XML from the current form information
function generateXML() {
    const data = getFormData();

    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        convertToXML(data, "introduction");

    displayGeneratedCode(xml);
}

// Generate XML when the button is clicked
document.getElementById("generate-xml").addEventListener(
    "click", generateXML
);

    // Format HTML elements with consistent indentation
    function formatHTML(element, level = 0) {
        const indent = "    ".repeat(level);
        const blockTags = ["MAIN", "FOOTER", "UL", "OL", "FIGURE"];

        if (!blockTags.includes(element.tagName) &&
            !element.querySelector("ol, ul")) {
            return indent + element.outerHTML;
        }

        const clone = element.cloneNode(false);
        const openingTag = clone.outerHTML.split("><")[0] + ">";

        const content = Array.from(element.childNodes).map(function (node) {
            if (node.nodeType === Node.ELEMENT_NODE) {
                return formatHTML(node, level + 1);
            }

            return "    ".repeat(level + 1) + node.textContent.trim();
        }).filter(function (line) {
            return line.trim() !== "";
        }).join("\n");

        return openingTag.startsWith("<")
            ? indent + openingTag + "\n" + content + "\n" +
            indent + "</" + element.tagName.toLowerCase() + ">"
            : indent + element.outerHTML;
    }

// Generate HTML source code from the current form data
    function generateHTML() {
        const data = getFormData();
        const html = generateIntroduction(data, true);

        // Create the main introduction content
        const main = document.createElement("main");

        main.appendChild(createElement("h2", "Introduction Form"));
        main.insertAdjacentHTML("beforeend", html);

        // Create the footer links
        const footer = document.createElement("footer");

        data.footerLinks.forEach(function (item, index) {
            if (index > 0) {
                footer.appendChild(document.createTextNode(" || "));
            }

            const link = createElement("a", item.label);
            link.setAttribute("href", item.url);
            footer.appendChild(link);
        });

        // Display the formatted HTML
        const output = formatHTML(main) + "\n\n" + footer.outerHTML;

        displayGeneratedCode(output);
    }

    // Generate HTML when the button is clicked
    document.getElementById("generate-html").addEventListener(
        "click", generateHTML
);
// Clear and hide the generated source code
function clearGeneratedCode() {
    generatedCode.value = "";
    generationResult.hidden = true;
}

// Remove generated code when the form is reset or cleared
form.addEventListener("reset", clearGeneratedCode);
clearButton.addEventListener("click", clearGeneratedCode);