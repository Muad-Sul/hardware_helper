// Find the diagnostic form
const diagnosticForm = document.getElementById("diagnostic-form");


if (diagnosticForm) {

    diagnosticForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const problem = document.getElementById("problem").value;


        const results = document.getElementById("diagnostic-results");

        let message = "";

        // Determine which troubleshooting advice to display

        if (problem === "no-display") {
            results.innerHTML = `
            <h3>No Display Troubleshooting</h3>

            <p>Are your computer's fans spinning when you turn it on?</p>

            <button type="button" id="fans-yes">Yes</button>
            <button type="button" id="fans-no">No</button>

            <p id="follow-up-result" aria-live="polite"></p>
        `;

            document.getElementById("fans-yes").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If the fans are spinning, check your monitor input and display cable. If your PC has a dedicated graphics card, make sure the monitor is connected to the correct video output.";
            });

            document.getElementById("fans-no").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If the fans are not spinning, check the power cable, outlet, and power supply switch. Your system may not be receiving power.";
            });

            return;
        }


        else if (problem === "overheating") {
            results.innerHTML = `
            <h3>Overheating Troubleshooting</h3>

            <p>Does your computer get hot even when you're not running demanding programs?</p>

            <button type="button" id="heat-yes">Yes</button>
            <button type="button" id="heat-no">No</button>

            <p id="follow-up-result" aria-live="polite"></p>
        `;

            document.getElementById("heat-yes").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "Your PC may have poor airflow, dust buildup, or a cooling issue. Check that the fans are spinning and inspect the vents for dust.";
            });

            document.getElementById("heat-no").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If overheating happens mainly during gaming or demanding tasks, check CPU and GPU temperatures, fan speeds, and case airflow.";
            });

            return;
        }


        else if (problem === "slow-performance") {
            results.innerHTML = `
            <h3>Slow Performance Troubleshooting</h3>

            <p>Is your computer slow even when you're only doing basic tasks, like browsing the internet?</p>

            <button type="button" id="slow-yes">Yes</button>
            <button type="button" id="slow-no">No</button>

            <p id="follow-up-result" aria-live="polite"></p>
        `;

            document.getElementById("slow-yes").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "Your computer may have too many background programs, low available RAM, or slow storage. Open Task Manager and check CPU, Memory, and Disk usage.";
            });

            document.getElementById("slow-no").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If your computer slows down mainly during gaming or demanding programs, check CPU and GPU temperatures, RAM usage, and whether your hardware meets the program's requirements.";
            });

            return;
        }


        else if (problem === "no-power") {
            results.innerHTML = `
            <h3>No Power Troubleshooting</h3>

            <p>Do any lights or fans turn on when you press the power button?</p>

            <button type="button" id="power-yes">Yes</button>
            <button type="button" id="power-no">No</button>

            <p id="follow-up-result" aria-live="polite"></p>
        `;

            document.getElementById("power-yes").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If lights or fans turn on, your PC is receiving some power. Check your monitor connection and look for any motherboard diagnostic lights. The issue may involve the display or another component.";
            });

            document.getElementById("power-no").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If nothing turns on, check the power outlet, power cable, and power supply switch. If you're using a desktop, make sure the power cable is firmly connected. A faulty power supply could also be responsible.";
            });

            return;
        }


        else if (problem === "random-shutdown") {
            results.innerHTML = `
            <h3>Random Shutdown Troubleshooting</h3>

            <p>Does your computer shut down mainly while gaming or running demanding programs?</p>

            <button type="button" id="shutdown-yes">Yes</button>
            <button type="button" id="shutdown-no">No</button>

            <p id="follow-up-result" aria-live="polite"></p>
        `;

            document.getElementById("shutdown-yes").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If your PC shuts down during demanding tasks, possible causes include overheating or power delivery problems. Check your CPU and GPU temperatures, make sure the fans are working, and inspect external power connections.";
            });

            document.getElementById("shutdown-no").addEventListener("click", function () {
                document.getElementById("follow-up-result").textContent =
                    "If your PC shuts down randomly even during basic tasks, possible causes include power issues, unstable hardware, or software errors. Check Windows Event Viewer for errors and inspect your power connections.";
            });

            return;
        }


        // Display the advice
        results.textContent = message;

    });
}


/****** Hardware Guide Search ******/

// Find the search input
const hardwareSearch = document.getElementById("hardware-search-input");

// Only run this code on the Hardware Guide page
if (hardwareSearch) {

    // Get all hardware cards
    const hardwareCards = document.querySelectorAll(".hardware-grid article");
    const noResults = document.getElementById("no-hardware-results");

    // Listen for typing in the search bar
    hardwareSearch.addEventListener("input", function () {

        // Get the search text and convert it to lowercase
        const searchText = hardwareSearch.value.toLowerCase().trim();

        // Check each hardware card
        let visibleCards = 0;
        hardwareCards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();

            // Show matching cards and hide non-matching cards
            if (cardText.includes(searchText)) {
                card.style.display = "";
                visibleCards++;
            } else {
                card.style.display = "none";
            }

        });

        // Show the message only when no cards match
        noResults.hidden = visibleCards !== 0;

    });
}


/****** FAQ Accordion ******/

// Find all FAQ question buttons
const faqQuestions = document.querySelectorAll(".faq-question");

// Add a click event to each question
faqQuestions.forEach(function (question) {

    question.addEventListener("click", function () {

        // Find the answer connected to this question
        const answerId = question.getAttribute("aria-controls");
        const answer = document.getElementById(answerId);

        // Toggle the answer's visibility
        answer.hidden = !answer.hidden;

        // Update the accessibility attribute
        question.setAttribute("aria-expanded", String(!answer.hidden));

    });

});



/****** Contact Form Validation ******/

// Find the contact form
const contactForm = document.getElementById("contact-form");

// Only run this code on the Contact page
if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Prevent the page from refreshing
        event.preventDefault();

        // Get the form values
        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value;
        const message = document.getElementById("contact-message").value.trim();

        // Find the feedback message
        const feedback = document.getElementById("contact-feedback");

        // Check that all fields are filled out
        if (name === "" || email === "" || subject === "" || message === "") {
            feedback.textContent = "Please fill out all fields.";
            return;
        }

        // Check the email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            feedback.textContent = "Please enter a valid email address.";
            return;
        }

        // Display confirmation
        feedback.textContent =
            "Form validated successfully! This is a demo, so your message was not sent.";

        // Clear the form
        contactForm.reset();

    });
}

/****** Dark and Light Mode Toggle ******/

// Find the theme toggle button
const themeToggle = document.getElementById("theme-toggle");

// Only run if the button exists on this page
if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        // Add or remove the light-mode class
        document.body.classList.toggle("light-mode");

        // Check which theme is currently active
        const isLightMode = document.body.classList.contains("light-mode");

        // Update the button text
        if (isLightMode) {
            themeToggle.textContent = "Dark Mode";
        } else {
            themeToggle.textContent = "Light Mode";
        }

        // Save the user's preference
        localStorage.setItem("theme", isLightMode ? "light" : "dark");

    });

    // Restore the saved theme when the page loads
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "Dark Mode";
    }
}
